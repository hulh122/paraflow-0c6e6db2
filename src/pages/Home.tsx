import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] labubu-app flex relative flex-col w-[390px] min-h-[700px]" style={{lineHeight: 1.4}}>
      {/* Status Bar */}
      <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
        <div className="time">9:41</div>
        <div className="text-xs flex" style={{rowGap: '0.375rem', columnGap: '0.375rem'}}>
          <i className="fas fa-signal"></i>
          <i className="fas fa-wifi"></i>
          <i className="fas fa-battery-three-quarters"></i>
        </div>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center h-14 pr-6 pl-6" style={{paddingTop: '0.375rem', paddingBottom: '0.375rem'}}>
        <div className="flex items-center">
          <div className="flex justify-center items-center w-8 h-8 mr-2">
            <i className="fas fa-dragon text-2xl" style={{color: 'rgba(163, 136, 238, 1)'}}></i>
          </div>
          <h1 className="text-[20px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>Labubu潮玩</h1>
        </div>
        <div className="bg-transparent flex justify-center items-center w-8 h-8">
          <i className="fas fa-search" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col pr-6 pl-6">
        {/* Hero Section */}
        <div className="overflow-x-hidden overflow-y-hidden relative w-full h-[180px] mt-4 mb-6 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
          <img 
            src="https://static-dev.paraflowcontent.com/public/resource/image/174aa162-5c06-47a7-b060-c68f4576bc82.jpeg" 
            alt="Labubu最新限量版潮玩系列" 
            className="w-full h-full object-cover"
          />
          <div className="flex absolute bottom-4 justify-center w-full" style={{left: 0}}>
            <div className="flex gap-y-1 gap-x-1">
              <div className="w-2 h-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full" style={{backgroundColor: 'rgba(163, 136, 238, 1)'}}></div>
              <div className="w-2 h-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full" style={{backgroundColor: 'rgba(255, 255, 255, 1)', opacity: '70%'}}></div>
              <div className="w-2 h-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full" style={{backgroundColor: 'rgba(255, 255, 255, 1)', opacity: '70%'}}></div>
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="mb-6 pt-8 pr-6 pb-8 pl-6 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl text-center" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
          <h2 className="mb-3 text-[24px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
            欢迎来到Labubu世界！
          </h2>
          <p className="mb-6 text-[14px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
            体验最刺激的盲盒抽取，发现你的专属Labubu收藏
          </p>
          <button 
            onClick={() => navigate('/draw-box-list')}
            className="pt-3 pr-6 pb-3 pl-6 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[16px] font-medium"
            style={{backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)'}}
          >
            立即开始抽盒 🎁
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="pt-4 pr-4 pb-4 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-center" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
            <div className="text-[24px] font-bold mb-1" style={{color: 'rgba(163, 136, 238, 1)'}}>8+</div>
            <div className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>系列可选</div>
          </div>
          <div className="pt-4 pr-4 pb-4 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-center" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
            <div className="text-[24px] font-bold mb-1" style={{color: 'rgba(255, 143, 171, 1)'}}>5%</div>
            <div className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>最稀有概率</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;