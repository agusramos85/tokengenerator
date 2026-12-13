// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract AdvancedERC20 {
    string public name;
    string public symbol;
    uint8 public immutable decimals;
    uint256 public totalSupply;
    address public owner;

    string public description;
    string public website;
    string public twitter;
    string public telegram;
    string public discord;
    string public logoUri;

    bool public immutable mintable;
    bool public immutable burnable;
    bool public immutable pausable;
    bool public immutable blacklistEnabled;
    bool public immutable maxTransactionEnabled;
    bool public immutable transferFeeEnabled;
    bool public immutable whitelistEnabled;
    bool public immutable reflectionEnabled;

    uint256 public immutable maxTransactionAmount;
    uint16 public immutable transferFeeBps;
    uint16 public immutable reflectionFeeBps;
    address public immutable transferFeeRecipient;
    uint256 public constant deploymentFee = 0.01 ether;

    bool public paused;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    mapping(address => bool) public isBlacklisted;
    mapping(address => bool) public isWhitelisted;

    uint256 private rewardPerTokenStored;
    uint256 private rewardPool;
    mapping(address => uint256) private rewardDebt;
    mapping(address => uint256) public pendingRewards;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed tokenOwner, address indexed spender, uint256 value);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    event Paused(address indexed account);
    event Unpaused(address indexed account);
    event BlacklistUpdated(address indexed account, bool isBlacklisted);
    event WhitelistUpdated(address indexed account, bool isWhitelisted);
    event RewardsClaimed(address indexed account, uint256 amount);

    error Unauthorized();
    error ZeroAddress();
    error InvalidAmount();
    error InsufficientBalance();
    error InsufficientAllowance();
    error FeatureDisabled();
    error ContractPaused();
    error BlacklistedAddress();
    error NotWhitelisted();
    error MaxTransactionExceeded();
    error IncorrectFee();
    error FeeTransferFailed();

    modifier onlyOwner() {
        if (msg.sender != owner) revert Unauthorized();
        _;
    }

    modifier whenNotPaused() {
        if (paused) revert ContractPaused();
        _;
    }

    constructor(
        string memory tokenName,
        string memory tokenSymbol,
        uint256 initialSupply,
        uint8 tokenDecimals,
        string memory tokenDescription,
        string memory websiteUri,
        string memory twitterUri,
        string memory telegramUri,
        string memory discordUri,
        string memory tokenLogoUri,
        bool mintableEnabled,
        bool burnableEnabled,
        bool pausableEnabled,
        bool blacklistFeatureEnabled,
        bool maxTxFeatureEnabled,
        bool transferFeeFeatureEnabled,
        bool whitelistFeatureEnabled,
        bool reflectionFeatureEnabled,
        uint256 maxTxAmount,
        uint16 feeBps,
        uint16 rewardBps,
        address feeRecipient,
        address deploymentFeeRecipient
    ) payable {
        if (feeRecipient == address(0) && transferFeeFeatureEnabled) revert ZeroAddress();
        if (deploymentFeeRecipient == address(0)) revert ZeroAddress();
        if (msg.value != deploymentFee) revert IncorrectFee();
        if (feeBps > 1000 || rewardBps > 1000) revert InvalidAmount();

        name = tokenName;
        symbol = tokenSymbol;
        decimals = tokenDecimals;
        description = tokenDescription;
        website = websiteUri;
        twitter = twitterUri;
        telegram = telegramUri;
        discord = discordUri;
        logoUri = tokenLogoUri;

        mintable = mintableEnabled;
        burnable = burnableEnabled;
        pausable = pausableEnabled;
        blacklistEnabled = blacklistFeatureEnabled;
        maxTransactionEnabled = maxTxFeatureEnabled;
        transferFeeEnabled = transferFeeFeatureEnabled;
        whitelistEnabled = whitelistFeatureEnabled;
        reflectionEnabled = reflectionFeatureEnabled;

        maxTransactionAmount = maxTxAmount;
        transferFeeBps = feeBps;
        reflectionFeeBps = rewardBps;
        transferFeeRecipient = feeRecipient;

        owner = msg.sender;
        isWhitelisted[msg.sender] = true;
        if (feeRecipient != address(0)) isWhitelisted[feeRecipient] = true;

        totalSupply = initialSupply;
        balanceOf[msg.sender] = initialSupply;
        rewardDebt[msg.sender] = initialSupply * rewardPerTokenStored;

        (bool success,) = payable(deploymentFeeRecipient).call{value: deploymentFee}("");
        if (!success) revert FeeTransferFailed();

        emit Transfer(address(0), msg.sender, initialSupply);
        emit OwnershipTransferred(address(0), msg.sender);
    }

    function transfer(address to, uint256 value) external returns (bool) {
        _transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) external returns (bool) {
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) external returns (bool) {
        uint256 currentAllowance = allowance[from][msg.sender];
        if (currentAllowance != type(uint256).max) {
            if (currentAllowance < value) revert InsufficientAllowance();
            unchecked {
                allowance[from][msg.sender] = currentAllowance - value;
            }
            emit Approval(from, msg.sender, currentAllowance - value);
        }
        _transfer(from, to, value);
        return true;
    }

    function mint(address to, uint256 value) external onlyOwner {
        if (!mintable) revert FeatureDisabled();
        if (to == address(0)) revert ZeroAddress();
        if (value == 0) revert InvalidAmount();

        _settleRewards(to);
        totalSupply += value;
        balanceOf[to] += value;
        _setRewardDebt(to);
        emit Transfer(address(0), to, value);
    }

    function burn(uint256 value) external whenNotPaused {
        if (!burnable) revert FeatureDisabled();
        if (value == 0) revert InvalidAmount();
        if (balanceOf[msg.sender] < value) revert InsufficientBalance();

        _settleRewards(msg.sender);
        balanceOf[msg.sender] -= value;
        totalSupply -= value;
        _setRewardDebt(msg.sender);
        emit Transfer(msg.sender, address(0), value);
    }

    function pause() external onlyOwner {
        if (!pausable) revert FeatureDisabled();
        paused = true;
        emit Paused(msg.sender);
    }

    function unpause() external onlyOwner {
        if (!pausable) revert FeatureDisabled();
        paused = false;
        emit Unpaused(msg.sender);
    }

    function setBlacklisted(address account, bool status) external onlyOwner {
        if (!blacklistEnabled) revert FeatureDisabled();
        if (account == address(0)) revert ZeroAddress();
        isBlacklisted[account] = status;
        emit BlacklistUpdated(account, status);
    }

    function setWhitelisted(address account, bool status) external onlyOwner {
        if (!whitelistEnabled) revert FeatureDisabled();
        if (account == address(0)) revert ZeroAddress();
        isWhitelisted[account] = status;
        emit WhitelistUpdated(account, status);
    }

    function claimRewards() external {
        if (!reflectionEnabled) revert FeatureDisabled();
        _settleRewards(msg.sender);
        uint256 amount = pendingRewards[msg.sender];
        if (amount == 0) revert InvalidAmount();
        if (rewardPool < amount) revert InsufficientBalance();

        pendingRewards[msg.sender] = 0;
        rewardPool -= amount;
        balanceOf[msg.sender] += amount;
        _setRewardDebt(msg.sender);
        emit Transfer(address(this), msg.sender, amount);
        emit RewardsClaimed(msg.sender, amount);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        if (newOwner == address(0)) revert ZeroAddress();
        address previousOwner = owner;
        owner = newOwner;
        isWhitelisted[newOwner] = true;
        emit OwnershipTransferred(previousOwner, newOwner);
    }

    function _transfer(address from, address to, uint256 value) private whenNotPaused {
        if (from == address(0) || to == address(0)) revert ZeroAddress();
        if (value == 0) revert InvalidAmount();
        if (balanceOf[from] < value) revert InsufficientBalance();
        if (blacklistEnabled && (isBlacklisted[from] || isBlacklisted[to])) {
            revert BlacklistedAddress();
        }
        if (whitelistEnabled && (!isWhitelisted[from] || !isWhitelisted[to])) {
            revert NotWhitelisted();
        }
        if (maxTransactionEnabled && from != owner && value > maxTransactionAmount) {
            revert MaxTransactionExceeded();
        }

        _settleRewards(from);
        _settleRewards(to);

        uint256 transferFee;
        if (transferFeeEnabled && from != owner && transferFeeRecipient != address(0)) {
            transferFee = value * transferFeeBps / 10_000;
        }

        uint256 reflectionFee;
        if (reflectionEnabled && from != owner) {
            reflectionFee = value * reflectionFeeBps / 10_000;
        }

        uint256 netAmount = value - transferFee - reflectionFee;
        balanceOf[from] -= value;
        balanceOf[to] += netAmount;

        if (transferFee != 0) {
            balanceOf[transferFeeRecipient] += transferFee;
            _setRewardDebt(transferFeeRecipient);
        }

        if (reflectionFee != 0) {
            rewardPool += reflectionFee;
            rewardPerTokenStored += reflectionFee * 1e18 / totalSupply;
        }

        _setRewardDebt(from);
        _setRewardDebt(to);
        emit Transfer(from, to, netAmount);
        if (transferFee != 0) emit Transfer(from, transferFeeRecipient, transferFee);
    }

    function _settleRewards(address account) private {
        if (!reflectionEnabled) return;
        uint256 current = balanceOf[account] * rewardPerTokenStored / 1e18;
        if (current > rewardDebt[account]) {
            pendingRewards[account] += current - rewardDebt[account];
        }
        rewardDebt[account] = current;
    }

    function _setRewardDebt(address account) private {
        if (reflectionEnabled) {
            rewardDebt[account] = balanceOf[account] * rewardPerTokenStored / 1e18;
        }
    }
}
