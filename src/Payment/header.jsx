import Logo from '../assets/logo.png'
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div className=" top-0 z-50 w-full bg-white  flex  shadow-md">
      <div className=' w-[20%] '>
        <Link to='/'>
          <img className='h-28 w-56 py-2 px-2 ml-auto object-contain' src={Logo} alt="Tân Sơn Nhất Travel" />
        </Link>
      </div>
    </div>
  );
}

export default Header;
