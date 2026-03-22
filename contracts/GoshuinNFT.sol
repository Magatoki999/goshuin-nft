// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GoshuinNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;

    struct HounouRecord {
        string shrine;
        string date;
        string weather;
        string timeOfDay;
        string blessing;
        string lang;
        uint256 amount;
        uint256 timestamp;
    }

    mapping(uint256 => HounouRecord) public records;

    event HounouMinted(
        uint256 indexed tokenId,
        address indexed to,
        string shrine,
        uint256 amount
    );

    constructor() ERC721("GoshuinInvoiceNFT", "GOIN") {}

    function mint(
        address to,
        string memory uri,
        string memory shrine,
        string memory date,
        string memory weather,
        string memory timeOfDay,
        string memory blessing,
        string memory lang,
        uint256 amount
    ) public onlyOwner returns (uint256) {
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);

        records[tokenId] = HounouRecord({
            shrine: shrine,
            date: date,
            weather: weather,
            timeOfDay: timeOfDay,
            blessing: blessing,
            lang: lang,
            amount: amount,
            timestamp: block.timestamp
        });

        emit HounouMinted(tokenId, to, shrine, amount);

        return tokenId;
    }

    function getRecord(uint256 tokenId) public view returns (HounouRecord memory) {
        return records[tokenId];
    }

    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }

    function tokenURI(uint256 tokenId)
        public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}