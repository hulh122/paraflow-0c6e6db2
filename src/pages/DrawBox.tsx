import { useState } from 'react';
import type { LabubuItem, DrawBoxSeries, DrawResult } from '../types';

const DrawBox = () => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawResult, setDrawResult] = useState<DrawResult | null>(null);

  // Mock data based on the HTML design
  const series: DrawBoxSeries = {
    id: 'space-adventure',
    name: '星际探险限定系列',
    subtitle: 'Labubu太空探险家',
    price: 69,
    items: [
      {
        id: '1',
        name: '太空船长',
        rarity: 'special',
        probability: 5,
        image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        color: 'rgba(255, 143, 171, 1)'
      },
      {
        id: '2', 
        name: '星际探险家',
        rarity: 'limited',
        probability: 15,
        image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        color: 'rgba(123, 204, 248, 1)'
      },
      {
        id: '3',
        name: '星球守护者', 
        rarity: 'rare',
        probability: 30,
        image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        color: 'rgba(130, 224, 170, 1)'
      },
      {
        id: '4',
        name: '银河旅行者',
        rarity: 'common', 
        probability: 50,
        image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        color: 'rgba(255, 217, 102, 1)'
      }
    ]
  };

  const handleDraw = async () => {
    setIsDrawing(true);
    
    // Simulate drawing animation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simple probability-based selection
    const rand = Math.random() * 100;
    let cumulativeProbability = 0;
    let selectedItem: LabubuItem = series.items[series.items.length - 1]; // Default to most common
    
    for (const item of series.items) {
      cumulativeProbability += item.probability;
      if (rand <= cumulativeProbability) {
        selectedItem = item;
        break;
      }
    }
    
    setDrawResult({
      item: selectedItem,
      timestamp: new Date()
    });
    setIsDrawing(false);
  };

  const resetDraw = () => {
    setDrawResult(null);
  };

  const getRarityLabel = (rarity: string) => {
    switch (rarity) {
      case 'special': return '稀有';
      case 'limited': return '限定';
      case 'rare': return '普通';
      case 'common': return '普通';
      default: return '普通';
    }
  };

  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] labubu-app flex relative flex-col justify-between w-[390px] min-h-[844px]" style={{lineHeight: 1.4}}>
      {/* Status Bar */}
      <div>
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
              <i className="fas fa-chevron-left text-lg" style={{color: 'rgba(61, 57, 72, 1)'}}></i>
            </div>
            <div>
              <h1 className="text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>{series.name}</h1>
              <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>{series.subtitle}</p>
            </div>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Probability Display */}
          <div className="mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
            <h2 className="mb-3 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>抽盒概率</h2>
            
            {series.items.map((item) => (
              <div key={item.id} className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[14px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    {item.name} ({getRarityLabel(item.rarity)})
                  </span>
                  <span className="text-[12px] font-medium" style={{color: item.color}}>
                    {item.probability}%
                  </span>
                </div>
                <div className="probability-bar w-full" style={{backgroundColor: 'rgba(241, 242, 246, 1)'}}>
                  <div 
                    className="probability-bar" 
                    style={{backgroundColor: item.color, width: `${item.probability}%`}}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Drawing Area */}
          <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
            {!drawResult && !isDrawing && (
              <>
                <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg"
                    alt="彩色神秘盒子"
                    className="w-[240px] h-[240px] object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3 className="mb-2 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    准备好开启你的太空探险了吗？
                  </h3>
                  <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                    点击下方按钮，揭晓你的专属Labubu
                  </p>
                </div>
              </>
            )}

            {isDrawing && (
              <>
                <div className="bounce-animation flex justify-center items-center w-[240px] h-[240px] mb-4">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg"
                    alt="正在抽取中..."
                    className="w-[240px] h-[240px] object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3 className="mb-2 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    抽取中...
                  </h3>
                  <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                    请稍候，正在为你揭晓惊喜
                  </p>
                </div>
              </>
            )}

            {drawResult && !isDrawing && (
              <>
                <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                  <img 
                    src={drawResult.item.image}
                    alt={drawResult.item.name}
                    className="w-[240px] h-[240px] object-cover"
                  />
                </div>
                <div className="text-center mb-4">
                  <div className="flex justify-center mb-1">
                    <span className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[10px]" 
                          style={{backgroundColor: drawResult.item.color, paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)'}}>
                      {getRarityLabel(drawResult.item.rarity)}款
                    </span>
                  </div>
                  <h3 className="mb-1 text-[20px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    恭喜！欧气爆发！
                  </h3>
                  <h4 className="mb-2 text-[16px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>
                    你获得了「{drawResult.item.name}」
                  </h4>
                  <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                    全球限量发售，仅1000个
                  </p>
                </div>
                <div className="flex gap-y-3 gap-x-3">
                  <button 
                    onClick={resetDraw}
                    className="pt-2 pr-4 pb-2 pl-4 border-t-solid border-r-solid border-b-solid border-l-solid border-t-[1px] border-r-[1px] border-b-[1px] border-l-[1px] rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[14px] font-medium"
                    style={{backgroundColor: 'rgba(255, 255, 255, 1)', color: 'rgba(163, 136, 238, 1)', borderColor: 'rgba(163, 136, 238, 1)'}}
                  >
                    加入收藏
                  </button>
                  <button 
                    className="pt-2 pr-4 pb-2 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[14px] font-medium"
                    style={{backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)'}}
                  >
                    立即寄出
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      {/* Bottom Action */}
      <div className="flex flex-col mt-6">
        <div className="pr-6 pb-6 pl-6">
          <button 
            onClick={drawResult ? resetDraw : handleDraw}
            disabled={isDrawing}
            className="shine-effect overflow-x-hidden overflow-y-hidden flex relative justify-center items-center w-full pt-4 pb-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[16px] font-medium"
            style={{backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)', opacity: isDrawing ? 0.5 : 1}}
          >
            <span style={{zIndex: 10}}>
              {drawResult ? '再抽一次' : isDrawing ? '抽取中...' : `立即抽取 ¥${series.price}`}
            </span>
          </button>
        </div>
        <div className="flex justify-center items-center h-[34px]" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
          <div className="home-indicator w-[134px] h-[5px] rounded-tl-[3px] rounded-tr-[3px] rounded-br-[3px] rounded-bl-[3px]"></div>
        </div>
      </div>
    </div>
  );
};

export default DrawBox;