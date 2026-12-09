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
    <path d="M2 2L8 7L2 12" stroke="#38B6FF" strokeWidth="2.2" strokeLinecap="square" />
    <path d="M9 2L15 7L9 12" stroke="#1E90FF" strokeWidth="1.8" strokeLinecap="square" opacity="0.75" />
    <path d="M22 2L16 7L22 12" stroke="#38B6FF" strokeWidth="2.2" strokeLinecap="square" />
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
  const chamferPx = size === 'sm' ? 8 : 12;
  const cornerStroke = accentColor === 'orange' ? '#FF6A1A' : '#45B8FF';
  const outerBorderColor =
    accentColor === 'orange' ? 'rgba(255, 106, 26, 0.36)' : 'rgba(36, 146, 255, 0.42)';

  return (
    <div className={`relative flex flex-col ${breathe ? 'animate-cyan-breathe' : ''} ${className}`}>
      {/* 精细钴蓝外框线 */}
      <div
        className={`relative flex-1 flex flex-col p-[1.5px] ${clipClass} shadow-[0_0_26px_rgba(12,102,228,0.22)]`}
        style={{ backgroundColor: outerBorderColor }}
      >
        {/* 深海蓝玻璃通透面板 */}
        <div
          className={`relative flex-1 flex flex-col bg-gradient-to-b from-[#061A44]/84 via-[#041335]/80 to-[#030F2B]/84 backdrop-blur-md shadow-[inset_0_0_28px_rgba(18,86,184,0.2)] ${clipClass} ${contentClassName}`}
        >
          {/* 顶部/底部居中电光蓝高光细线 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#56C2FF]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#2E9BFF]/45 to-transparent"
          />
          {children}
        </div>
      </div>

      {/* 四角亮蓝倒角L形高亮角标 */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-[1px] -left-[1px] h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d={`M1 22V${chamferPx}L${chamferPx} 1H22`}
          stroke={cornerStroke}
          strokeWidth="2.2"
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
          strokeWidth="2.2"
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
          strokeWidth="2.2"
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
          strokeWidth="2.2"
          strokeLinecap="square"
        />
      </svg>
    </div>
  );
};
