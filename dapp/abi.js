const contractABI = [
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "uint256", "name": "fileId", "type": "uint256" },
      { "indexed": false, "internalType": "string", "name": "ipfsHash", "type": "string" },
      { "indexed": false, "internalType": "address", "name": "sender", "type": "address" },
      { "indexed": false, "internalType": "address", "name": "receiver", "type": "address" }
    ],
    "name": "FileSent",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "fileCount",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "_fileId", "type": "uint256" }],
    "name": "getFile",
    "outputs": [
      { "internalType": "string", "name": "", "type": "string" },
      { "internalType": "address", "name": "", "type": "address" },
      { "internalType": "address", "name": "", "type": "address" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_ipfsHash", "type": "string" },
      { "internalType": "address", "name": "_receiver", "type": "address" }
    ],
    "name": "sendFile",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

/* 🔴 YOUR DEPLOYED CONTRACT ADDRESS */
const contractAddress = "0xf391d7aFe09aEdEb8E06A2Be41bc402935631283";
