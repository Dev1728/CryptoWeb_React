import React ,{ useState, useEffect} from "react";
import { Avatar, Button, Menu, Typography } from "antd";
import { Link, useLocation } from "react-router-dom";
import {
  FundOutlined,
  HomeOutlined,
  MoneyCollectOutlined,
  BulbOutlined,
} from "@ant-design/icons";
import icon from "../../public/icons8-c-100.png";

const Navbar = () => {

  const [activeMenu, setActiveMenu] = useState(true);
  const [screenSize , setScreenSize] = useState(null);

  useEffect(()=>{
    const handleResize = ()=> setScreenSize(window.innerWidth);

    window.addEventListener('resize',handleResize);
    handleResize();
    return ()=> window.addEventListener('resize',handleResize);
  },[])

  useEffect(()=>{
    if(screenSize < 768){
      setActiveMenu(false);
    }else{
      setActiveMenu(true);
    }
  },[screenSize]);

  const location = useLocation();

  const items = [
    { key: "/", icon: <HomeOutlined />, label: <Link to="/">Home</Link> },
    {
      key: "/cryptocurrencies",
      icon: <FundOutlined />,
      label: <Link to="/cryptocurrencies">CryptoCurrencies</Link>,
    },
    {
      key: "/exchangers",
      icon: <MoneyCollectOutlined />,
      label: <Link to="/">Exchangers</Link>,
    },
    { key: "/news", icon: <BulbOutlined />, label: <Link to="/news">News</Link> },
  ];

  const activeKey =
    items.find((item) =>
      location.pathname === item.key ||
      location.pathname.startsWith(item.key + "/")
    )?.key || "/";

  return (
    <div className="nav-container">
      <div className="logo-container">
        <div className="nav-inline-container">
          <Avatar size='large' src={icon} />
          <Link to="/" style={{fontSize:'40px',fontWeight:'bold',fontStyle:'oblique',textDecoration:'none',textUnderlinePosition:'unset'}}>Crypto<span style={{color:'darkorange'}}>Verse</span></Link>
        </div>
        <Button className="menu-control-container" onClick={()=> setActiveMenu(!activeMenu)}></Button>
      </div>

      {activeMenu && (<Menu
        theme="dark"
        mode="vertical"
        selectedKeys={[activeKey]}
        items={items}
      />)}
    </div>
  );
};

export default Navbar;
