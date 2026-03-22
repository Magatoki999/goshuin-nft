const hre = require("hardhat");

async function main() {
  const CONTRACT_ADDRESS = "0x3A637bD5a5Ff49667Ff279BDa263c9118e7b2a03";
  
  // goshuin-devのアドレスを入力
  const NEW_OWNER = "0x0a4a4F7F8D69Af17F8Dc69cadeBc5eD1B2e90716";

  const GoshuinNFT = await hre.ethers.getContractAt("GoshuinNFT", CONTRACT_ADDRESS);

  console.log("オーナー権限を移譲中...");
  const tx = await GoshuinNFT.transferOwnership(NEW_OWNER);
  await tx.wait();

  console.log(`✅ オーナー権限移譲完了: ${NEW_OWNER}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});