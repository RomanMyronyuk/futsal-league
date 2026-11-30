import styled from 'styled-components';

export const ChartFrame = styled.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`;

export const ChartTooltip = styled.div<{ $x: number; $y: number; $flip: boolean }>`
  position: absolute;
  left: ${({ $x }) => $x}px;
  top: ${({ $y }) => $y}px;
  transform: translate(${({ $flip }) => ($flip ? 'calc(-100% - 12px)' : '12px')}, -50%);
  pointer-events: none;
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  box-shadow: ${({ theme }) => theme.shadows.md};
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;
  z-index: 2;

  .muted {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const Swatch = styled.span<{ $color: string }>`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({ $color }) => $color};
  margin-right: 6px;
  vertical-align: -1px;
`;

export const LegendRow = styled.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: 8px;
`;
