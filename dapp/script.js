let web3;
let contract;
let account;

/* 🔴 PINATA JWT */
const pinataJWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJhM2U3YmM5My0xYmZhLTQ2ODItYjU1Yy1iZTYyYzdiYjQ3YWQiLCJlbWFpbCI6ImFzaG5rc2tjQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6IkZSQTEifSx7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6Ik5ZQzEifV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiJjYTUzZDA3ZmYyNGYwYzU4YzQ3NCIsInNjb3BlZEtleVNlY3JldCI6IjZkMGQyMzgyNjhiNjgwZTQ4YjFjYjg4YTgxNmFlYzk0OTIwMDA4NDNiZmUyNTEwYTFiMmUzZTBjOTExMWMxMGEiLCJleHAiOjE3OTgxODc4MTl9.IGuwofXMGE5XGCpo8Q9eYJPvRIMu1T1aZl6TY4xDODM";

/* CONNECT WALLET */
async function connectWallet() {
  if (!window.ethereum) {
    alert("Install MetaMask");
    return;
  }

  const accounts = await ethereum.request({ method: "eth_requestAccounts" });
  account = accounts[0];

  web3 = new Web3(window.ethereum);
  contract = new web3.eth.Contract(contractABI, contractAddress);

  document.getElementById("walletAddress").innerText =
    "Connected: " + account;
}

/* UPLOAD TO IPFS + SEND HASH */
async function uploadAndSend() {
  try {
    if (!account) await connectWallet();

    const fileInput = document.getElementById("fileInput");
    const receiver = document.getElementById("receiverAddress").value;

    if (!fileInput.files.length || !receiver) {
      alert("Select file & receiver address");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    const res = await fetch(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${pinataJWT}`
        },
        body: formData
      }
    );

    const data = await res.json();
    const ipfsHash = data.IpfsHash;

    await contract.methods
      .sendFile(ipfsHash, receiver)
      .send({ from: account });

    alert("File sent successfully!");
  } catch (err) {
    console.error(err);
    alert("Upload failed");
  }
}

/* VIEW RECEIVED FILES */
async function getReceivedFiles() {
  if (!account) await connectWallet();

  const list = document.getElementById("fileList");
  list.innerHTML = "";

  const count = await contract.methods.fileCount().call();

  for (let i = 0; i < count; i++) {
    const file = await contract.methods.getFile(i).call();

    if (file[2].toLowerCase() === account.toLowerCase()) {
      const li = document.createElement("li");
      li.innerHTML = `
        From: ${file[1]}<br>
        <a href="https://gateway.pinata.cloud/ipfs/${file[0]}" target="_blank">
          View File
        </a>
      `;
      list.appendChild(li);
    }
  }

  if (!list.innerHTML) {
    list.innerHTML = "<li>No files received</li>";
  }
}
