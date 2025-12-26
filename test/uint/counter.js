const { assert ,expect } = require("chai");
const { ethers,deployments, getNamedAccounts } = require("hardhat");
const {developmentChains} = require("../../helper-hardhat-config");
const helpers = require("@nomicfoundation/hardhat-network-helpers");
!developmentChains.includes(network.name)?describe.skip:
describe(" test Counter contract ", async function () {
    let counter;
    let firstAccount;
    beforeEach(async function () {
        // Deploy Counter contract before each test
        await deployments.fixture(["all"]);
        firstAccount = (await getNamedAccounts()).firstAccount; 
        // console.log("firstAccount",firstAccount);     
        const counterDeployments = await deployments.get("Counter");    
        counter = await ethers.getContractAt(counterDeployments.abi, counterDeployments.address);//获取已经部署的合约实例       
    });

    it("test if the owner is  firstAccount , success", async function () {
            // Test implementation goes here        
            await counter.waitForDeployment();
            const contractOwner = await counter.owner();
            assert.equal(contractOwner, firstAccount);
    });

    it("test after deploy the getCount is zero , success", async function () {
            // Test implementation goes here        
            await counter.waitForDeployment();
            const contractOwner = await counter.getCount();
            assert.equal(contractOwner, 0);
    });

    it("test after count getCount is one , success ", async function () {
            // Test implementation goes here        
            await counter.waitForDeployment();
            await counter.count();
            const contractOwner = await counter.getCount();
            assert.equal(contractOwner, 1n);
    });

    it("test after count CountInc event triggered, success ", async function () {
            // Test implementation goes here        
            await counter.waitForDeployment();
            await counter.count();
            const event = await counter.queryFilter("CountInc");
            assert.equal(event[0].args[0], firstAccount);
            assert.equal(event[0].args[1], 1n);
    });

});