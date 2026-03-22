const hre = require("hardhat");

async function main() {
  const CONTRACT_ADDRESS = "0x3A637bD5a5Ff49667Ff279BDa263c9118e7b2a03";
  const TO_ADDRESS = "0x2e455Bd0A092Ae3AF06F28573Ff32EDe76dd7b68";

  const GoshuinNFT = await hre.ethers.getContractAt("GoshuinNFT", CONTRACT_ADDRESS);

  const nfts = [
    {
      uri: "ipfs://bafybeibazptc4wra6ls7dcm7z2hluajahbfoiruxdqjmg75pvtzlrg54sq/1.json",
      shrine: "飛梅天満宮", date: "令和七年三月二十日",
      weather: "clear", timeOfDay: "midday", blessing: "心願成就", lang: "ja", amount: 500
    },
    {
      uri: "ipfs://bafybeibazptc4wra6ls7dcm7z2hluajahbfoiruxdqjmg75pvtzlrg54sq/2.json",
      shrine: "飛梅天満宮", date: "令和七年三月二十日",
      weather: "rain", timeOfDay: "evening", blessing: "厄除開運", lang: "ja", amount: 500
    },
    {
      uri: "ipfs://bafybeibazptc4wra6ls7dcm7z2hluajahbfoiruxdqjmg75pvtzlrg54sq/3.json",
      shrine: "飛梅天満宮", date: "令和七年三月二十日",
      weather: "snow", timeOfDay: "night", blessing: "無病息災", lang: "ja", amount: 500
    },
  ];

  for (let i = 0; i < nfts.length; i++) {
    const n = nfts[i];
    console.log(`NFT #${i + 1} ミント中...`);
    const tx = await GoshuinNFT.mint(
      TO_ADDRESS, n.uri, n.shrine, n.date,
      n.weather, n.timeOfDay, n.blessing, n.lang, n.amount
    );
    await tx.wait();
    console.log(`✅ NFT #${i + 1} ミント完了 TX: ${tx.hash}`);
  }

  console.log("🌸 全NFTミント完了！");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});