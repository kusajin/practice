require("@nomicfoundation/hardhat-toolbox");
require("hardhat-deploy");
require("dotenv").config();
const SEPOLIA_URL= process.env.SEPOLIA_URL;
const PRIVATE_KEY= process.env.PRIVATE_KEY;
const ETHERSCANE_API_KEY= process.env.ETHERSCANE_API_KEY;
module.exports = {
  defaultNetwork: "hardhat",
  solidity: "0.8.24",
  mocha:{
    timeout:500000 //等待500秒超时
  },
  networks:{
    hardhat:{
      chainId:31337
    },
    sepolia:{
      url:SEPOLIA_URL,
      accounts:[PRIVATE_KEY],
      chainId:11155111
    }
  },
  namedAccounts:{
    firstAccount:{
      default:0
    },
    secondAccount:{
      default:1
    }
  },
  etherscan: {
    apiKey: {
      sepolia:ETHERSCANE_API_KEY
    }
  }
};