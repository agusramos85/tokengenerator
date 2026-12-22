const CHAIN_NAMES = {
  1: "Ethereum",
  10: "Optimism",
  137: "Polygon",
  42161: "Arbitrum",
  8453: "Base",
  11155111: "Sepolia",
  84532: "Base Sepolia",
  6343: "MegaETH Testnet",
};

const EXPLORERS = {
  1: "https://etherscan.io",
  10: "https://optimistic.etherscan.io",
  137: "https://polygonscan.com",
  42161: "https://arbiscan.io",
  8453: "https://basescan.org",
  11155111: "https://sepolia.etherscan.io",
  84532: "https://sepolia.basescan.org",
  6343: "https://testnet-mega.etherscan.io",
};

const NATIVE_SYMBOLS = {
  1: "ETH",
  10: "ETH",
  137: "POL",
  42161: "ETH",
  8453: "ETH",
  11155111: "ETH",
  84532: "ETH",
  6343: "ETH",
};

const CHAIN_PARAMS = {
  1: {
    chainName: "Ethereum",
    rpcUrls: ["https://eth.llamarpc.com"],
    blockExplorerUrls: ["https://etherscan.io"],
  },
  10: {
    chainName: "Optimism",
    rpcUrls: ["https://optimism-rpc.publicnode.com"],
    blockExplorerUrls: ["https://optimistic.etherscan.io"],
  },
  137: {
    chainName: "Polygon",
    rpcUrls: ["https://polygon-rpc.com"],
    blockExplorerUrls: ["https://polygonscan.com"],
  },
  42161: {
    chainName: "Arbitrum",
    rpcUrls: ["https://arb1.arbitrum.io/rpc"],
    blockExplorerUrls: ["https://arbiscan.io"],
  },
  8453: {
    chainName: "Base",
    rpcUrls: ["https://mainnet.base.org"],
    blockExplorerUrls: ["https://basescan.org"],
  },
  11155111: {
    chainName: "Sepolia",
    rpcUrls: ["https://ethereum-sepolia-rpc.publicnode.com"],
    blockExplorerUrls: ["https://sepolia.etherscan.io"],
  },
  84532: {
    chainName: "Base Sepolia",
    rpcUrls: ["https://sepolia.base.org"],
    blockExplorerUrls: ["https://sepolia.basescan.org"],
  },
  6343: {
    chainName: "MegaETH Testnet",
    rpcUrls: ["https://carrot.megaeth.com/rpc"],
    blockExplorerUrls: ["https://testnet-mega.etherscan.io"],
  },
};

const DEPLOYMENT_FEE = "0.01";
const DEPLOYMENT_FEE_RECIPIENT =
  "0x48722199cc710353cA45AA67a0334EDB88D3c297";

const translations = {
  en: {
    page_title: "ERC-20 Token Generator",
    meta_description: "Create and deploy a custom ERC-20 token without code.",
    brand_home: "TokenForge home",
    language: "Language",
    connect_wallet: "Connect wallet",
    eyebrow: "ERC-20 deployment studio",
    hero_title: "Create your token in",
    hero_emphasis: "five minutes.",
    hero_copy:
      "Configure a custom ERC-20 token, choose its advanced features, and deploy it directly to your connected wallet.",
    deployment_price_label: "Deployment price",
    deployment_price_note: "One fixed fee per token deployment.",
    process_kicker: "How it works",
    process_title: "Deploy your token in 3 simple steps",
    process_copy:
      "No coding required. Configure your token, connect your wallet, and deploy.",
    process_configure_title: "Configure your token",
    process_configure_copy:
      "Add your token name, symbol, supply, decimals and optional features.",
    process_connect_title: "Connect & confirm",
    process_connect_copy:
      "Connect your wallet, choose a network and review the deployment fee.",
    process_deploy_title: "Deploy to the blockchain",
    process_deploy_copy:
      "Confirm the transaction and receive your deployed token contract.",
    generator_label: "Token generator",
    launch_your_token: "Launch your token",
    side_title: "Four steps to a live ERC-20.",
    step_basic_title: "Basic info",
    step_basic_copy: "Name, symbol and supply",
    step_social_title: "Social & logo",
    step_social_copy: "Project metadata",
    step_features_title: "Features",
    step_features_copy: "Advanced token behavior",
    step_deploy_title: "Review & deploy",
    step_deploy_copy: "Confirm and deploy",
    test_network_title: "Use a test network",
    test_network_copy: "Test your token before using real funds.",
    step_one: "Step 1 of 4",
    basic_info: "Basic information",
    wallet_not_connected: "Wallet not connected",
    token_name: "Token name",
    token_name_placeholder: "e.g. Acme Token",
    token_name_help: "Full display name, 3–50 characters.",
    token_symbol: "Token symbol",
    token_symbol_placeholder: "e.g. ACM",
    token_symbol_help: "A short uppercase ticker.",
    initial_supply: "Initial supply",
    supply_placeholder: "1000000",
    initial_supply_help: "Minted to your connected wallet.",
    decimals: "Decimals",
    decimals_help: "18 decimals is recommended.",
    description: "Token description",
    description_placeholder: "Describe your token...",
    description_help: "Optional metadata stored by the contract.",
    step_two: "Step 2 of 4",
    social_logo: "Social links & logo",
    website: "Website",
    twitter: "Twitter / X",
    telegram: "Telegram",
    discord: "Discord",
    logo_uri: "Token logo URL",
    logo_help: "Use a public PNG, JPG, SVG or WebP URL.",
    step_three: "Step 3 of 4",
    advanced_features: "Advanced features",
    mintable: "Mintable",
    mintable_help: "Owner can create additional tokens.",
    burnable: "Burnable",
    burnable_help: "Holders can permanently destroy tokens.",
    pausable: "Pausable",
    pausable_help: "Owner can pause and resume transfers.",
    blacklist: "Blacklist",
    blacklist_help: "Block selected addresses.",
    max_transaction: "Max transaction",
    max_transaction_help: "Limit each outgoing transfer.",
    transfer_fee: "Transfer fee",
    transfer_fee_help: "Charge a fee on each transfer.",
    whitelist: "Whitelist",
    whitelist_help: "Restrict transfers to approved addresses.",
    reflection: "Reflection rewards",
    reflection_help: "Share a fee with token holders.",
    max_transaction_amount: "Max transaction amount",
    transfer_fee_percentage: "Transfer fee percentage",
    fee_recipient: "Fee recipient",
    reflection_percentage: "Reflection fee percentage",
    step_four: "Step 4 of 4",
    review_deploy: "Review & deploy",
    token: "Token",
    supply_decimals: "Supply & decimals",
    network: "Network",
    owner: "Owner",
    not_connected: "Not connected",
    features: "Features",
    deployment_fee: "Deployment fee",
    immutable_title: "Deployment is immutable",
    immutable_copy:
      "Advanced features and core parameters cannot be changed after deployment.",
    connect_wallet_to_deploy: "Connect wallet to deploy",
    deploy_token: "Deploy token",
    deploying: "Deploying… confirm in wallet",
    token_deployed: "Token deployed",
    view_explorer: "View on explorer",
    back: "Back",
    continue: "Continue",
    footer_tagline: "TokenForge · Deploy responsibly",
    footer_audit: "Smart contracts are not independently audited.",
    disclaimer_kicker: "Important information",
    disclaimer_title: "Before you deploy",
    disclaimer_immutable:
      "Deployment is permanent. Token parameters and advanced features cannot be changed after deployment.",
    disclaimer_wallet:
      "You are responsible for your wallet, private keys, network selection and transaction fees.",
    disclaimer_audit:
      "This contract template has not been independently audited. Test on a test network before using real funds.",
    no_features: "Standard ERC-20",
    chain: "Chain {chainId}",
    native_currency: "native currency",
    fee_value: "{fee} {symbol}",
    no_wallet:
      "No injected wallet found. Install a browser wallet to continue.",
    opening_wallet: "Opening your wallet…",
    switching_network: "Switching network…",
    wallet_connection_failed: "Wallet connection failed.",
    network_switch_failed: "Could not switch networks.",
    artifact_load_error: "Could not load the token contract artifact.",
    invalid_basic:
      "Enter a token name, symbol, supply and decimal configuration.",
    invalid_max_transaction: "Enter a valid maximum transaction amount.",
    invalid_transfer_fee:
      "Enter a valid transfer fee and a valid fee recipient address.",
    invalid_reflection: "Enter a valid reflection fee percentage.",
    invalid_address: "Enter a valid wallet address.",
    preparing_deployment: "Preparing contract deployment…",
    transaction_submitted:
      "Transaction submitted. Waiting for confirmation…",
    deployment_success: "Token deployed successfully.",
    deployment_failed: "Deployment failed.",
  },
  es: {
    page_title: "Generador de tokens ERC-20",
    meta_description:
      "Crea y despliega un token ERC-20 personalizado sin código.",
    brand_home: "Inicio de TokenForge",
    language: "Idioma",
    connect_wallet: "Conectar billetera",
    eyebrow: "Estudio de despliegue ERC-20",
    hero_title: "Crea tu token en",
    hero_emphasis: "cinco minutos.",
    hero_copy:
      "Configura un token ERC-20 personalizado, elige sus funciones avanzadas y despliega directamente en tu billetera.",
    deployment_price_label: "Precio de despliegue",
    deployment_price_note: "Una tarifa fija por cada despliegue.",
    process_kicker: "Cómo funciona",
    process_title: "Despliega tu token en 3 pasos simples",
    process_copy:
      "Sin código. Configura tu token, conecta tu billetera y despliega.",
    process_configure_title: "Configura tu token",
    process_configure_copy:
      "Añade el nombre, símbolo, suministro, decimales y funciones opcionales.",
    process_connect_title: "Conecta y confirma",
    process_connect_copy:
      "Conecta tu billetera, elige una red y revisa la tarifa de despliegue.",
    process_deploy_title: "Despliega en la blockchain",
    process_deploy_copy:
      "Confirma la transacción y recibe el contrato de tu token desplegado.",
    generator_label: "Generador de tokens",
    launch_your_token: "Lanza tu token",
    side_title: "Cuatro pasos para tener un ERC-20 activo.",
    step_basic_title: "Información básica",
    step_basic_copy: "Nombre, símbolo y suministro",
    step_social_title: "Redes y logo",
    step_social_copy: "Metadatos del proyecto",
    step_features_title: "Funciones",
    step_features_copy: "Comportamiento avanzado",
    step_deploy_title: "Revisar y desplegar",
    step_deploy_copy: "Confirmar y desplegar",
    test_network_title: "Usa una red de prueba",
    test_network_copy: "Prueba tu token antes de usar fondos reales.",
    step_one: "Paso 1 de 4",
    basic_info: "Información básica",
    wallet_not_connected: "Billetera no conectada",
    token_name: "Nombre del token",
    token_name_placeholder: "p. ej., Token Acme",
    token_name_help: "Nombre completo, de 3 a 50 caracteres.",
    token_symbol: "Símbolo del token",
    token_symbol_placeholder: "p. ej., ACM",
    token_symbol_help: "Símbolo corto en mayúsculas.",
    initial_supply: "Suministro inicial",
    supply_placeholder: "1000000",
    initial_supply_help: "Se acuña en tu billetera conectada.",
    decimals: "Decimales",
    decimals_help: "Se recomiendan 18 decimales.",
    description: "Descripción del token",
    description_placeholder: "Describe tu token...",
    description_help: "Metadatos opcionales almacenados por el contrato.",
    step_two: "Paso 2 de 4",
    social_logo: "Redes sociales y logo",
    website: "Sitio web",
    twitter: "Twitter / X",
    telegram: "Telegram",
    discord: "Discord",
    logo_uri: "URL del logo",
    logo_help: "Usa una URL pública PNG, JPG, SVG o WebP.",
    step_three: "Paso 3 de 4",
    advanced_features: "Funciones avanzadas",
    mintable: "Acuñable",
    mintable_help: "El propietario puede crear más tokens.",
    burnable: "Quemable",
    burnable_help: "Los titulares pueden destruir tokens.",
    pausable: "Pausable",
    pausable_help: "El propietario puede pausar las transferencias.",
    blacklist: "Lista negra",
    blacklist_help: "Bloquea direcciones seleccionadas.",
    max_transaction: "Máximo por transacción",
    max_transaction_help: "Limita cada transferencia saliente.",
    transfer_fee: "Tarifa de transferencia",
    transfer_fee_help: "Cobra una tarifa en cada transferencia.",
    whitelist: "Lista blanca",
    whitelist_help: "Restringe transferencias a direcciones aprobadas.",
    reflection: "Recompensas por reflexión",
    reflection_help: "Comparte una tarifa con los titulares.",
    max_transaction_amount: "Cantidad máxima por transacción",
    transfer_fee_percentage: "Porcentaje de tarifa",
    fee_recipient: "Destinatario de la tarifa",
    reflection_percentage: "Porcentaje de reflexión",
    step_four: "Paso 4 de 4",
    review_deploy: "Revisar y desplegar",
    token: "Token",
    supply_decimals: "Suministro y decimales",
    network: "Red",
    owner: "Propietario",
    not_connected: "No conectado",
    features: "Funciones",
    deployment_fee: "Tarifa de despliegue",
    immutable_title: "El despliegue es inmutable",
    immutable_copy:
      "Las funciones avanzadas y parámetros principales no se pueden cambiar después.",
    connect_wallet_to_deploy: "Conecta la billetera para desplegar",
    deploy_token: "Desplegar token",
    deploying: "Desplegando… confirma en la billetera",
    token_deployed: "Token desplegado",
    view_explorer: "Ver en el explorador",
    back: "Atrás",
    continue: "Continuar",
    footer_tagline: "TokenForge · Despliega responsablemente",
    footer_audit:
      "Los contratos inteligentes no han sido auditados de forma independiente.",
    disclaimer_kicker: "Información importante",
    disclaimer_title: "Antes de desplegar",
    disclaimer_immutable:
      "El despliegue es permanente. Los parámetros y las funciones avanzadas no se pueden cambiar después.",
    disclaimer_wallet:
      "Eres responsable de tu billetera, claves privadas, red seleccionada y tarifas de transacción.",
    disclaimer_audit:
      "Esta plantilla no ha sido auditada de forma independiente. Prueba en una red de prueba antes de usar fondos reales.",
    no_features: "ERC-20 estándar",
    chain: "Cadena {chainId}",
    native_currency: "moneda nativa",
    fee_value: "{fee} {symbol}",
    no_wallet:
      "No se encontró una billetera inyectada. Instala una billetera de navegador.",
    opening_wallet: "Abriendo tu billetera…",
    switching_network: "Cambiando de red…",
    wallet_connection_failed: "No se pudo conectar la billetera.",
    network_switch_failed: "No se pudo cambiar de red.",
    artifact_load_error:
      "No se pudo cargar el artefacto del contrato del token.",
    invalid_basic:
      "Ingresa nombre, símbolo, suministro y configuración de decimales.",
    invalid_max_transaction:
      "Ingresa una cantidad máxima por transacción válida.",
    invalid_transfer_fee:
      "Ingresa una tarifa válida y una dirección de destinatario válida.",
    invalid_reflection: "Ingresa un porcentaje de reflexión válido.",
    invalid_address: "Ingresa una dirección de billetera válida.",
    preparing_deployment: "Preparando el despliegue del contrato…",
    transaction_submitted:
      "Transacción enviada. Esperando confirmación…",
    deployment_success: "Token desplegado correctamente.",
    deployment_failed: "No se pudo desplegar.",
  },
};

const state = {
  provider: null,
  signer: null,
  account: null,
  chainId: null,
  requestedChainId: 1,
  artifact: null,
  language: "en",
  currentStep: 1,
};

const elements = {
  connectWallet: document.querySelector("#connectWallet"),
  walletLabel: document.querySelector("#walletLabel"),
  chainBadge: document.querySelector("#chainBadge"),
  chainLabel: document.querySelector("#chainLabel"),
  networkSelect: document.querySelector("#networkSelect"),
  tokenName: document.querySelector("#tokenName"),
  tokenSymbol: document.querySelector("#tokenSymbol"),
  initialSupply: document.querySelector("#initialSupply"),
  decimals: document.querySelector("#decimals"),
  description: document.querySelector("#description"),
  website: document.querySelector("#website"),
  twitter: document.querySelector("#twitter"),
  telegram: document.querySelector("#telegram"),
  discord: document.querySelector("#discord"),
  logoUri: document.querySelector("#logoUri"),
  mintable: document.querySelector("#mintable"),
  burnable: document.querySelector("#burnable"),
  pausable: document.querySelector("#pausable"),
  blacklist: document.querySelector("#blacklist"),
  maxTransaction: document.querySelector("#maxTransaction"),
  transferFee: document.querySelector("#transferFee"),
  whitelist: document.querySelector("#whitelist"),
  reflection: document.querySelector("#reflection"),
  maxTransactionAmount: document.querySelector("#maxTransactionAmount"),
  transferFeePercent: document.querySelector("#transferFeePercent"),
  feeRecipient: document.querySelector("#feeRecipient"),
  reflectionPercent: document.querySelector("#reflectionPercent"),
  maxTxSetting: document.querySelector("#maxTxSetting"),
  transferFeeSetting: document.querySelector("#transferFeeSetting"),
  feeRecipientSetting: document.querySelector("#feeRecipientSetting"),
  reflectionSetting: document.querySelector("#reflectionSetting"),
  supplySymbol: document.querySelector("#supplySymbol"),
  maxTxSymbol: document.querySelector("#maxTxSymbol"),
  reviewToken: document.querySelector("#reviewToken"),
  reviewSupply: document.querySelector("#reviewSupply"),
  reviewNetwork: document.querySelector("#reviewNetwork"),
  reviewOwner: document.querySelector("#reviewOwner"),
  reviewFeatures: document.querySelector("#reviewFeatures"),
  reviewFee: document.querySelector("#reviewFee"),
  deploymentPriceValue: document.querySelector("#deploymentPriceValue"),
  deployButton: document.querySelector("#deployButton"),
  deployLabel: document.querySelector("#deployLabel"),
  backButton: document.querySelector("#backButton"),
  nextButton: document.querySelector("#nextButton"),
  formStatus: document.querySelector("#formStatus"),
  result: document.querySelector("#result"),
  resultAddress: document.querySelector("#resultAddress"),
  explorerLink: document.querySelector("#explorerLink"),
  pageTitle: document.querySelector("#pageTitle"),
  metaDescription: document.querySelector("#metaDescription"),
};

function t(key, replacements = {}) {
  let value = translations[state.language][key] || translations.en[key] || key;
  for (const [name, replacement] of Object.entries(replacements)) {
    value = value.replace(`{${name}}`, replacement);
  }
  return value;
}

function shortAddress(address) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

function setStatus(message, isError = false) {
  elements.formStatus.textContent = message;
  elements.formStatus.style.color = isError ? "#a04435" : "#65736d";
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem("tokenforge-language");
    if (saved === "en" || saved === "es") return saved;
  } catch {
    // Storage can be unavailable in private browsing contexts.
  }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

function applyLanguage(language) {
  state.language = language;
  document.documentElement.lang = language;
  document.title = t("page_title");
  elements.pageTitle.textContent = t("page_title");
  elements.metaDescription.content = t("meta_description");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.language === language),
    );
  });

  try {
    localStorage.setItem("tokenforge-language", language);
  } catch {
    // The selected language still applies for the current page.
  }
  updateReview();
}

function updateSymbol() {
  const symbol = elements.tokenSymbol.value.trim().toUpperCase() || "TOK";
  elements.supplySymbol.textContent = symbol;
  elements.maxTxSymbol.textContent = symbol;
}

function updateFeatureSettings() {
  elements.maxTxSetting.hidden = !elements.maxTransaction.checked;
  elements.transferFeeSetting.hidden = !elements.transferFee.checked;
  elements.feeRecipientSetting.hidden = !elements.transferFee.checked;
  elements.reflectionSetting.hidden = !elements.reflection.checked;
  updateReview();
}

function selectedFeatureNames() {
  const featureMap = [
    [elements.mintable, "mintable"],
    [elements.burnable, "burnable"],
    [elements.pausable, "pausable"],
    [elements.blacklist, "blacklist"],
    [elements.maxTransaction, "max_transaction"],
    [elements.transferFee, "transfer_fee"],
    [elements.whitelist, "whitelist"],
    [elements.reflection, "reflection"],
  ];
  const names = featureMap
    .filter(([checkbox]) => checkbox.checked)
    .map(([, key]) => t(key));
  return names.length ? names.join(", ") : t("no_features");
}

function updateReview() {
  const name = elements.tokenName.value.trim();
  const symbol = elements.tokenSymbol.value.trim().toUpperCase();
  const supply = elements.initialSupply.value;
  const decimals = elements.decimals.value;
  const nativeSymbol =
    NATIVE_SYMBOLS[state.chainId] || t("native_currency");
  const feeValue = t("fee_value", {
    fee: DEPLOYMENT_FEE,
    symbol: nativeSymbol,
  });

  elements.reviewToken.textContent =
    name && symbol ? `${name} (${symbol})` : "—";
  elements.reviewSupply.textContent =
    supply && decimals
      ? `${supply} · ${decimals} ${state.language === "es" ? "decimales" : "decimals"}`
      : "—";
  elements.reviewFeatures.textContent = selectedFeatureNames();
  elements.reviewFee.textContent = feeValue;
  elements.deploymentPriceValue.textContent = feeValue;
}

function showStep(step) {
  state.currentStep = step;
  document.querySelectorAll("[data-form-step]").forEach((section) => {
    section.hidden = Number(section.dataset.formStep) !== step;
  });
  document.querySelectorAll("#stepNav li").forEach((item) => {
    item.classList.toggle("active", Number(item.dataset.step) === step);
  });
  elements.backButton.hidden = step === 1;
  elements.nextButton.hidden = step === 4;
  elements.deployButton.disabled = step !== 4 || !state.account;
  setStatus("");
  updateReview();
}

function validateStep(step) {
  if (step === 1) {
    const name = elements.tokenName.value.trim();
    const symbol = elements.tokenSymbol.value.trim();
    const supply = elements.initialSupply.value;
    if (
      name.length < 3 ||
      symbol.length < 2 ||
      !supply ||
      Number(supply) < 0
    ) {
      setStatus(t("invalid_basic"), true);
      return false;
    }
  }

  if (step === 3) {
    if (
      elements.maxTransaction.checked &&
      (!elements.maxTransactionAmount.value ||
        Number(elements.maxTransactionAmount.value) <= 0)
    ) {
      setStatus(t("invalid_max_transaction"), true);
      return false;
    }
    if (elements.transferFee.checked) {
      const percent = Number(elements.transferFeePercent.value);
      if (
        !elements.transferFeePercent.value ||
        percent <= 0 ||
        percent > 10 ||
        !ethers.isAddress(elements.feeRecipient.value)
      ) {
        setStatus(t("invalid_transfer_fee"), true);
        return false;
      }
    }
    if (
      elements.reflection.checked &&
      (!elements.reflectionPercent.value ||
        Number(elements.reflectionPercent.value) <= 0 ||
        Number(elements.reflectionPercent.value) > 10)
    ) {
      setStatus(t("invalid_reflection"), true);
      return false;
    }
  }
  setStatus("");
  return true;
}

function setDeploying(isDeploying) {
  elements.deployButton.disabled =
    isDeploying || state.currentStep !== 4 || !state.account;
  elements.deployLabel.textContent = isDeploying
    ? t("deploying")
    : state.account
      ? t("deploy_token")
      : t("connect_wallet_to_deploy");
}

async function loadArtifact() {
  if (state.artifact) return state.artifact;
  const response = await fetch("./artifacts/AdvancedERC20.json");
  if (!response.ok) throw new Error(t("artifact_load_error"));
  state.artifact = await response.json();
  return state.artifact;
}

async function updateWalletUi() {
  elements.networkSelect.value = String(
    state.chainId || state.requestedChainId,
  );

  if (!state.account) {
    elements.walletLabel.textContent = t("connect_wallet");
    elements.chainLabel.textContent = t("wallet_not_connected");
    elements.reviewNetwork.textContent = t("connect_wallet");
    elements.reviewOwner.textContent = t("not_connected");
    elements.chainBadge.classList.remove("connected");
    elements.connectWallet.classList.remove("connected");
    setDeploying(false);
    updateReview();
    return;
  }

  const chainName =
    CHAIN_NAMES[state.chainId] || t("chain", { chainId: state.chainId });
  elements.walletLabel.textContent = shortAddress(state.account);
  elements.chainLabel.textContent = chainName;
  elements.reviewNetwork.textContent = chainName;
  elements.reviewOwner.textContent = shortAddress(state.account);
  elements.chainBadge.classList.add("connected");
  elements.connectWallet.classList.add("connected");
  setDeploying(false);
  updateReview();
}

async function connectWallet() {
  if (!window.ethereum) {
    setStatus(t("no_wallet"), true);
    return;
  }

  try {
    setStatus(t("opening_wallet"));
    state.provider = new ethers.BrowserProvider(window.ethereum);
    await state.provider.send("eth_requestAccounts", []);
    state.signer = await state.provider.getSigner();
    state.account = await state.signer.getAddress();
    await switchNetwork(state.requestedChainId);
    state.chainId = Number((await state.provider.getNetwork()).chainId);
    await updateWalletUi();
    setStatus("");
  } catch (error) {
    setStatus(
      error.shortMessage ||
        error.message ||
        t("wallet_connection_failed"),
      true,
    );
  }
}

async function handleAccountsChanged(accounts) {
  state.account = accounts[0] || null;
  if (state.account) {
    state.signer = await state.provider.getSigner();
  } else {
    state.signer = null;
  }
  await updateWalletUi();
}

async function handleChainChanged(chainIdHex) {
  state.chainId = Number.parseInt(chainIdHex, 16);
  state.requestedChainId = state.chainId;
  await updateWalletUi();
}

async function switchNetwork(chainId) {
  if (!state.provider) {
    state.chainId = chainId;
    state.requestedChainId = chainId;
    await updateWalletUi();
    return;
  }

  const chainIdHex = `0x${chainId.toString(16)}`;
  try {
    await state.provider.send("wallet_switchEthereumChain", [
      { chainId: chainIdHex },
    ]);
  } catch (error) {
    if (error.code !== 4902) throw error;
    const params = CHAIN_PARAMS[chainId];
    if (!params) throw error;

    await state.provider.send("wallet_addEthereumChain", [
      {
        chainId: chainIdHex,
        chainName: params.chainName,
        nativeCurrency: {
          name: chainId === 137 ? "POL" : "Ether",
          symbol: NATIVE_SYMBOLS[chainId],
          decimals: 18,
        },
        rpcUrls: params.rpcUrls,
        blockExplorerUrls: params.blockExplorerUrls,
      },
    ]);
  }

  state.chainId = chainId;
  state.requestedChainId = chainId;
  await updateWalletUi();
}

function percentToBps(percent) {
  return Math.round(Number(percent) * 100);
}

async function deployToken(event) {
  event.preventDefault();

  if (!state.account || !state.signer) {
    await connectWallet();
    if (!state.account) return;
  }

  if (state.chainId !== state.requestedChainId) {
    try {
      await switchNetwork(state.requestedChainId);
    } catch (error) {
      setStatus(
        error.shortMessage ||
          error.message ||
          t("network_switch_failed"),
        true,
      );
      return;
    }
  }

  if (![1, 2, 3].every(validateStep)) return;

  try {
    setDeploying(true);
    setStatus(t("preparing_deployment"));
    const artifact = await loadArtifact();
    const factory = new ethers.ContractFactory(
      artifact.abi,
      artifact.bytecode,
      state.signer,
    );

    const decimals = Number(elements.decimals.value);
    const maxTxAmount = elements.maxTransaction.checked
      ? ethers.parseUnits(elements.maxTransactionAmount.value, decimals)
      : 0n;
    const feeRecipient = elements.transferFee.checked
      ? ethers.getAddress(elements.feeRecipient.value)
      : ethers.ZeroAddress;
    const transferFeeBps = elements.transferFee.checked
      ? percentToBps(elements.transferFeePercent.value)
      : 0;
    const reflectionFeeBps = elements.reflection.checked
      ? percentToBps(elements.reflectionPercent.value)
      : 0;

    const contract = await factory.deploy(
      elements.tokenName.value.trim(),
      elements.tokenSymbol.value.trim().toUpperCase(),
      ethers.parseUnits(elements.initialSupply.value, decimals),
      decimals,
      elements.description.value.trim(),
      elements.website.value.trim(),
      elements.twitter.value.trim(),
      elements.telegram.value.trim(),
      elements.discord.value.trim(),
      elements.logoUri.value.trim(),
      elements.mintable.checked,
      elements.burnable.checked,
      elements.pausable.checked,
      elements.blacklist.checked,
      elements.maxTransaction.checked,
      elements.transferFee.checked,
      elements.whitelist.checked,
      elements.reflection.checked,
      maxTxAmount,
      transferFeeBps,
      reflectionFeeBps,
      feeRecipient,
      DEPLOYMENT_FEE_RECIPIENT,
      { value: ethers.parseEther(DEPLOYMENT_FEE) },
    );

    setStatus(t("transaction_submitted"));
    await contract.waitForDeployment();
    const address = await contract.getAddress();

    elements.resultAddress.textContent = address;
    elements.result.hidden = false;
    const explorer = EXPLORERS[state.chainId];
    elements.explorerLink.href = explorer
      ? `${explorer}/address/${address}`
      : "#";
    elements.explorerLink.hidden = !explorer;
    setStatus(t("deployment_success"));
  } catch (error) {
    setStatus(
      error.shortMessage ||
        error.reason ||
        error.message ||
        t("deployment_failed"),
      true,
    );
  } finally {
    setDeploying(false);
  }
}

elements.connectWallet.addEventListener("click", connectWallet);
elements.networkSelect.addEventListener("change", async () => {
  const chainId = Number(elements.networkSelect.value);
  state.requestedChainId = chainId;

  if (!state.account || !state.provider) {
    state.chainId = chainId;
    await updateWalletUi();
    return;
  }

  try {
    setStatus(t("switching_network"));
    await switchNetwork(chainId);
    setStatus("");
  } catch (error) {
    setStatus(
      error.shortMessage ||
        error.message ||
        t("network_switch_failed"),
      true,
    );
  }
});
elements.tokenSymbol.addEventListener("input", updateSymbol);
elements.tokenName.addEventListener("input", updateReview);
elements.initialSupply.addEventListener("input", updateReview);
elements.decimals.addEventListener("change", updateReview);
[
  elements.mintable,
  elements.burnable,
  elements.pausable,
  elements.blacklist,
  elements.maxTransaction,
  elements.transferFee,
  elements.whitelist,
  elements.reflection,
].forEach((checkbox) => {
  checkbox.addEventListener("change", updateFeatureSettings);
});

elements.nextButton.addEventListener("click", () => {
  if (!validateStep(state.currentStep)) return;
  showStep(state.currentStep + 1);
});
elements.backButton.addEventListener("click", () => {
  showStep(state.currentStep - 1);
});
document.querySelector("#tokenForm").addEventListener("submit", deployToken);
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    updateWalletUi();
  });
});

if (window.ethereum) {
  window.ethereum.on("accountsChanged", handleAccountsChanged);
  window.ethereum.on("chainChanged", handleChainChanged);
}

state.language = getInitialLanguage();
applyLanguage(state.language);
showStep(1);
updateWalletUi();
