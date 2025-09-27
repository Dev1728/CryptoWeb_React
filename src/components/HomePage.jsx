import React from 'react'
import {Typography ,Statistic, Row, Col } from 'antd'
import {Link} from 'react-router-dom'
import millify from 'millify'
import  {useGetCryptosQuery } from '../Services/cryptoAPI.js';
import { Cryptocurrencies ,News} from '../components/index.js';
import Loader from './Loader.jsx';

const {Title} = Typography;

const HomePage = () => {
  const {data , isFetching} = useGetCryptosQuery(10);
  // console.log(data);
  const globalStats = data?.data?.stats;

  if(isFetching) return <Loader />;
  return (
    <>
      <Title level={2} className='heading' style={{fontFamily:'sans-serif', color:'tomato'}
      }>Global Crypto Stats</Title>
      <Row>
        <Col span={12}><Statistic title='Total Cryptocurrencies' value={globalStats.total}/></Col>
        <Col span={12}><Statistic title='Total Exchanges' value={millify(globalStats.totalExchanges)}/></Col>
        <Col span={12}><Statistic title='Total Market Cap' value={millify(globalStats.totalMarketCap)}/></Col>
        <Col span={12}><Statistic title='Total Markets' value={millify(globalStats.totalMarkets)}/></Col>
        <Col span={12}><Statistic title='Total 24h Volume' value={millify(globalStats.total24hVolume)}/></Col>  
      </Row>
      <div className='home-heading-container'>
        <Title level={2} className='home-title' style={{fontSize:'20px'}}>Top 10 Crypto-currencies in the world</Title>
        <Title level={3} className='show-more'><Link to='/cryptocurrencies'>show more</Link></Title>
      </div>
      <Cryptocurrencies simplified/>
        <div className='home-heading-container'>
          <Title level={2} className='home-title'>Latest news in the world</Title>
          <Title level={3} className='show-more'><Link to='/news'>show more</Link></Title>
        </div>
      <News simplified/>
    </>
  )
}

export default HomePage