import { useState } from 'react';
import { Menu, Button, Avatar } from 'antd';
import { Link } from 'react-router-dom';
import icon1 from '../assets/icon1.png';
import icon3 from '../assets/icon3.png';
import icon4 from '../assets/icon4.png';
import icon9 from '../assets/icon9.png';
const SidebarMenu = () => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [activeSection, setActiveSection] = useState('Settings');
  const user = JSON.parse(localStorage.getItem('userNav'));

  if (!user) {
    return <p className="text-center">Chưa có người dùng đăng nhập</p>;
  }

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  const confirmLogout = () => {
    localStorage.removeItem('userNav');
    window.location.reload();
  };

  const menuItemClass = (section) =>
    `px-4 py-2 mt-2 cursor-pointer flex items-center rounded-lg transition duration-200 hover:bg-green-500 ${activeSection === section ? '' : ''}`;

  return (
    <div className="mt-2 w-72 flex-shrink-0 sticky top-[185px] self-start z-20 p-4 bg-white border border-gray-200 rounded-lg shadow-lg">
      <div className="flex items-center mb-4">
        <Avatar src={user.avatar || '../assets/User.png'} size={64} />
        <div className="ml-4">
          <p className="font-semibold text-lg">{user.name}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      </div>
      <Menu mode="inline" className="py-2" theme="light">
        <Menu.Item key="points" className="flex items-center">
          0 Điểm
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item key="SetPlace" className={menuItemClass('SetPlace')}>
          <Link to="/setplace" onClick={() => setActiveSection('SetPlace')}>
            <img src={icon4} alt="Đặt chỗ của tôi" className="inline-block w-5 h-5 mr-2" />
            Đặt chỗ của tôi
          </Link>
        </Menu.Item>
        <Menu.Item key="Transaction" className={menuItemClass('Transaction')}>
          <Link to="/Transaction" onClick={() => setActiveSection('Transaction')}>
            <img src={icon3} alt="Danh sách giao dịch" className="inline-block w-5 h-5 mr-2" />
            Danh sách giao dịch
          </Link>
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item key="Settings" className={menuItemClass('Settings')}>
          <Link to="/settings" onClick={() => setActiveSection('Settings')}>
            <img src={icon1} alt="Chỉnh sửa hồ sơ" className="inline-block w-5 h-5 mr-2" />
            Tài Khoản
          </Link>
        </Menu.Item>

        <Menu.Item key="logout">
          <Button type="link" onClick={() => setShowLogoutModal(true)} className="flex items-center w-full text-left">
            <img src={icon9} alt="Đăng xuất" className="inline-block w-5 h-5 mr-2" />
            Đăng xuất
          </Button>
        </Menu.Item>
      </Menu>

      {showLogoutModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 w-full h-full bg-black opacity-40" onClick={cancelLogout} />
          <div className="flex items-center justify-center min-h-screen px-4 py-8">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md z-10 relative transition-transform transform">
              <h2 className="text-2xl font-bold mb-3">Đang đăng xuất</h2>
              <p className="mb-4">
                Ôi không! Bạn sẽ bỏ lỡ rất nhiều quyền lợi khi đăng nhập: Ưu đãi độc quyền GlobeTrek, Lưu hành trình yêu thích, và những tiện ích chỉ dành riêng cho thành viên. Bạn có chắc vẫn muốn đăng xuất?
              </p>
              <div className="flex justify-end">
                <button className="bg-gray-500 text-white px-4 py-2 rounded-md mr-2" onClick={cancelLogout}>Không</button>
                <button className="bg-[#4CA771] text-white px-4 py-2 rounded-md" onClick={confirmLogout}>Có</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SidebarMenu;
