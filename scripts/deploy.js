const hre = require("hardhat");

async function main() {
  console.log("GoshuinNFT をデプロイ中...");

  const GoshuinNFT = await hre.ethers.getContractFactory("GoshuinNFT");
  const contract = await GoshuinNFT.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log(`✅ GoshuinNFT デプロイ完了: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});