import { useNavigate } from 'react-router-dom';

function DrawBoxList() {
  const navigate = useNavigate();

  const newSeries = [
    {
      name: '星空梦境系列',
      price: 69,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/0bbcaba2-69ec-4c32-a568-7947044fbe3f.jpeg',
      tag: '稀有款5%',
      tagColor: 'rgba(163, 136, 238, 1)'
    },
    {
      name: '海洋世界系列',
      price: 79,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/7bef08e3-8f94-4ca3-9a06-1f68ee8dd953.jpeg',
      tag: '限量款',
      tagColor: 'rgba(123, 204, 248, 1)'
    },
    {
      name: '糖果仙境系列',
      price: 59,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/ecd23712-dd92-4b8f-a42b-1f7559f386c1.jpeg',
      tag: '预售中',
      tagColor: 'rgba(255, 143, 171, 1)'
    }
  ];

  const hotSeries = [
    {
      name: '太空探险系列',
      description: '限量发售1000个，含金色特殊款',
      price: 69,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/5503032d-89d7-4dec-86de-00ca7955f623.jpeg'
    },
    {
      name: '万圣节限定系列',
      description: '南瓜主题，隐藏荧光款概率10%',
      price: 59,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/768729d3-fb5a-4946-af44-16583fdc0435.jpeg'
    },
    {
      name: '春日花园系列',
      description: '四种花色可集齐，稀有款概率15%',
      price: 69,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/cc960a4a-03b8-4a09-94bb-4c77fbe744e9.jpeg'
    }
  ];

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
            <i className="fas fa-gift text-2xl" style={{color: 'rgba(163, 136, 238, 1)'}}></i>
          </div>
          <h1 className="text-[20px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>盲盒抽盒</h1>
        </div>
        <div className="bg-transparent flex justify-center items-center w-8 h-8">
          <i className="fas fa-history" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col pr-6 pl-6">
        {/* New Series Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>新品系列</h2>
            <a href="#" className="flex items-center text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
              <span>查看全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          <div className="overflow-x-auto flex gap-y-4 gap-x-4 pb-2">
            {newSeries.map((series, index) => (
              <div key={index} className="overflow-x-hidden overflow-y-hidden min-w-[140px] rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
                <div className="overflow-x-hidden overflow-y-hidden w-[140px] h-[140px]">
                  <img src={series.image} alt={series.name} className="w-full h-full object-cover" />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 className="overflow-x-hidden overflow-y-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    {series.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>¥{series.price}</span>
                    <div 
                      className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[10px]" 
                      style={{backgroundColor: series.tagColor, paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)'}}
                    >
                      {series.tag}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hot Series Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>热门系列</h2>
            <a href="#" className="flex items-center text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
              <span>查看全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          
          {hotSeries.map((series, index) => (
            <div key={index} className="overflow-x-hidden overflow-y-hidden mb-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
              <div className="overflow-x-hidden overflow-y-hidden w-full h-[200px]">
                <img src={series.image} alt={series.name} className="w-full h-full object-cover" />
              </div>
              <div className="pt-4 pr-4 pb-4 pl-4">
                <h3 className="mb-1 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                  {series.name}
                </h3>
                <p className="mb-3 text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                  {series.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>
                    ¥{series.price}起
                  </span>
                  <button 
                    onClick={() => navigate('/draw-box')}
                    className="pt-2 pr-4 pb-2 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[12px]"
                    style={{backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)'}}
                  >
                    立即抽盒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default DrawBoxList;