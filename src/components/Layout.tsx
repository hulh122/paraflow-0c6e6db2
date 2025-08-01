import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigation = [
    { path: '/', icon: 'fas fa-house', label: '首页', key: 'home' },
    { path: '/draw-box-list', icon: 'fas fa-gift', label: '抽盒', key: 'draw' },
    { path: '/profile', icon: 'fas fa-user', label: '我的', key: 'profile' }
  ];
  
  const isDrawBoxActive = location.pathname === '/draw-box-list' || location.pathname === '/draw-box';

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">
        {children}
      </div>
      
      {/* Bottom Navigation */}
      <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
        {navigation.map((nav) => (
          <button
            key={nav.key}
            onClick={() => navigate(nav.path)}
            className="flex flex-col grow shrink items-center"
            style={{flexBasis: '0%'}}
          >
            <div className="flex justify-center items-center w-6 h-6">
              <i 
                className={nav.icon} 
                style={{color: (nav.key === 'draw' ? isDrawBoxActive : location.pathname === nav.path) ? 'rgba(163, 136, 238, 1)' : 'rgba(122, 120, 129, 1)'}}
              />
            </div>
            <span 
              className="mt-1 text-[12px]"
              style={{
                color: (nav.key === 'draw' ? isDrawBoxActive : location.pathname === nav.path) ? 'rgba(163, 136, 238, 1)' : 'rgba(122, 120, 129, 1)',
                fontWeight: (nav.key === 'draw' ? isDrawBoxActive : location.pathname === nav.path) ? 'medium' : 'normal'
              }}
            >
              {nav.label}
            </span>
          </button>
        ))}
      </nav>
      
      <div className="flex justify-center items-center h-[34px]" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
        <div className="home-indicator w-[134px] h-[5px] rounded-tl-[3px] rounded-tr-[3px] rounded-br-[3px] rounded-bl-[3px]"></div>
      </div>
    </div>
  );
};

export default Layout;