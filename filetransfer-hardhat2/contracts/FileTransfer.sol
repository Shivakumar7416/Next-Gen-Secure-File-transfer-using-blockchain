// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

contract FileTransfer {
    struct File {
        string ipfsHash;
        address sender;
        address receiver;
    }

    File[] public files;

    event FileSent(
        uint256 fileId,
        string ipfsHash,
        address sender,
        address receiver
    );

    function sendFile(string memory _ipfsHash, address _receiver) public {
        files.push(File(_ipfsHash, msg.sender, _receiver));
        emit FileSent(files.length - 1, _ipfsHash, msg.sender, _receiver);
    }

    function fileCount() public view returns (uint256) {
        return files.length;
    }

    function getFile(uint256 _fileId)
        public
        view
        returns (string memory, address, address)
    {
        File memory f = files[_fileId];
        return (f.ipfsHash, f.sender, f.receiver);
    }
}
