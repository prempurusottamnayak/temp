// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract FoodTrace {
    struct Batch {
        string batchId;
        string name;
        string origin;
        uint256 timestamp;
        address registrar;
        string status;
        string ipfsHash; // optional link to off-chain docs
    }

    mapping(string => Batch) public batches;
    string[] public batchList;
    event BatchRegistered(string batchId, string name, string origin, uint256 timestamp);
    event BatchUpdated(string batchId, string status);

    function registerBatch(string memory batchId, string memory name, string memory origin, string memory ipfsHash) public {
        require(bytes(batches[batchId].batchId).length == 0, "Batch exists");
        Batch memory b = Batch({
            batchId: batchId,
            name: name,
            origin: origin,
            timestamp: block.timestamp,
            registrar: msg.sender,
            status: "CREATED",
            ipfsHash: ipfsHash
        });
        batches[batchId] = b;
        batchList.push(batchId);
        emit BatchRegistered(batchId, name, origin, block.timestamp);
    }

    function updateBatchStatus(string memory batchId, string memory status) public {
        require(bytes(batches[batchId].batchId).length != 0, "Not exists");
        batches[batchId].status = status;
        emit BatchUpdated(batchId, status);
    }

    function getBatch(string memory batchId) public view returns (Batch memory) {
        return batches[batchId];
    }

    function totalBatches() public view returns (uint256) {
        return batchList.length;
    }
}
