import React from 'react';

interface CyberFrameProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  size?: 'md' | 'sm';
  breathe?: boolean;
  accentColor?: 'cyan' | 'orange';
}

export const PanelTitleGlyph: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 14"
    className={`h-3.5 w-5 shrink-0 ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M2 2L8 7L2 12" stroke="#00E5FF" strokeWidth="2.2" strokeLinecap="square" />
    <path d="M9 2L15 7L9 12" stroke="#53B8E8" strokeWidth="1.8" strokeLinecap="square" opacity="0.7" />
    <path d="M22 2L16 7L22 12" stroke="#00E5FF" strokeWidth="2.2" strokeLinecap="square" />
  </svg>
);

export const CyberFrame: React.FC<CyberFrameProps> = ({
  children,
  className = '',
  contentClassName = '',
  size = 'md',
  breathe = true,
  accentColor = 'cyan',
}) => {
  const clipClass = size === 'sm' ? 'chamfer-box-sm' : 'chamfer-box';
  const chamferPx = size === 'sm' ? 9 : 14;
  const cornerStroke = accentColor === 'orange' ? '#FF5C00' : '#00E5FF';
  const outerBorderColor =
    accentColor === 'orange' ? 'rgba(255, 92, 0, 0.28)' : 'rgba(0, 229, 255, 0.26)';

  return (
    <div className={`relative flex flex-col ${breathe ? 'animate-cyan-breathe' : ''} ${className}`}>
      {/* 1px 精细八边形外框线 */}
      <div
        className={`relative flex-1 flex flex-col p-[1px] ${clipClass}`}
        style={{ backgroundColor: outerBorderColor }}
      >
        {/* 通透深空玻璃面板 */}
        <div
          className={`relative flex-1 flex flex-col bg-[#040D1E]/78 backdrop-blur-md ${clipClass} ${contentClassName}`}
        >
          {/* 顶部/底部居中高光细线 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF]/30 to-transparent"
          />
          {children}
        </div>
      </div>

      {/* 四角亮青/橙倒角L形高亮角标（复刻参考图精细HUD边框） */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-[1px] -left-[1px] h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d={`M1 22V${chamferPx}L${chamferPx} 1H22`}
          stroke={cornerStroke}
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-[1px] -right-[1px] h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d={`M2 1H${24 - chamferPx}L23 ${chamferPx}V22`}
          stroke={cornerStroke}
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d={`M1 2V${24 - chamferPx}L${chamferPx} 23H22`}
          stroke={cornerStroke}
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d={`M2 23H${24 - chamferPx}L23 ${24 - chamferPx}V2`}
          stroke={cornerStroke}
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
    </div>
  );
};
