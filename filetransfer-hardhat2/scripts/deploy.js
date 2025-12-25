async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying with account:", deployer.address);

  const FileTransfer = await ethers.getContractFactory(
    "contracts/FileTransfer.sol:FileTransfer"
  );

  const contract = await FileTransfer.deploy();
  await contract.deployed();

  console.log("FileTransfer deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
