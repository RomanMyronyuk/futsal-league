// Base UI primitives in the Futsal League design system:
// dark surfaces, cream text, fills instead of outlines, no shadows, 4 px grid.
import styled, { css } from 'styled-components';
import { fadeInUp } from '@/styles/theme';

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xl} 32px ${({ theme }) => theme.spacing.xxl};
  animation: ${fadeInUp} 0.35s ease;

  @media (max-width: 600px) {
    padding: ${({ theme }) => theme.spacing.lg} 20px ${({ theme }) => theme.spacing.xl};
  }
`;

/** Panel: #191919, radius 20, no border, no shadow. */
export const Card = styled.div<{ $variant?: 'default' | 'elevated' | 'glow' }>`
  background: ${({ theme, $variant }) => ($variant === 'elevated' ? theme.colors.surfaceElevated : theme.colors.surface)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 20px;
  }
`;

const buttonVariants = {
  // One cream button per screen
  primary: css`
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.primaryHover};
    }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.secondaryHover};
    }
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${({ theme }) => theme.colors.border};

    &:hover:not(:disabled) {
      text-decoration-color: currentColor;
    }
  `,
};

export const Button = styled.button<{
  $variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  $fullWidth?: boolean;
  $size?: 'sm' | 'md' | 'lg';
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: ${({ $size }) => ($size === 'sm' ? '40px' : '48px')};
  padding: ${({ $size }) => ($size === 'sm' ? '10px 14px' : $size === 'lg' ? '18px 24px' : '16px 20px')};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: inherit;
  font-size: ${({ $size }) => ($size === 'sm' ? '14px' : '16px')};
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  transition: background ${({ theme }) => theme.transitions.fast};
  white-space: nowrap;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  touch-action: manipulation;

  ${({ $variant = 'primary' }) => buttonVariants[$variant]}

  &:disabled {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text.secondary};
    cursor: not-allowed;
    text-decoration: none;
  }
`;

const field = css`
  min-height: 48px;
  padding: 12px 16px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 16px; /* 16px stops iOS zooming into the field */
  color: ${({ theme }) => theme.colors.text.primary};
  width: 100%;
  transition: border-color ${({ theme }) => theme.transitions.fast};
  -webkit-appearance: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export const Input = styled.input`
  ${field}
`;

export const Select = styled.select`
  ${field}
  cursor: pointer;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a8a7c' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 18px;
  padding-right: 44px;

  option {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export const Label = styled.label`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

export const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

/** Display: 600 italic, tight leading. */
export const Title = styled.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.text.primary};
  overflow-wrap: anywhere;
`;

export const Subtitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.011em;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.text.primary};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: 600px) {
    font-size: 20px;
  }
`;

/** "{ Section label }" — the system's quiet section heading. */
export const SectionLabel = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  &::before {
    content: '{ ';
  }
  &::after {
    content: ' }';
  }
`;

export const TableWrapper = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({ theme }) => theme.spacing.lg};
  padding: 0 ${({ theme }) => theme.spacing.lg};
  scrollbar-width: thin;

  @media (max-width: 600px) {
    margin: 0 -20px;
    padding: 0 20px;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  min-width: 480px;

  @media (max-width: 600px) {
    font-size: 15px;
    min-width: 400px;
  }
`;

export const Th = styled.th`
  text-align: left;
  padding: 12px;
  font-weight: 400;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
  white-space: nowrap;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: 600px) {
    padding: 10px 8px;
  }
`;

export const Td = styled.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`;

export const Tr = styled.tr`
  &:last-child td {
    border-bottom: none;
  }
`;

export const Flex = styled.div<{
  $gap?: string;
  $justify?: string;
  $align?: string;
  $wrap?: string;
  $direction?: string;
}>`
  display: flex;
  gap: ${({ $gap, theme }) => $gap || theme.spacing.md};
  justify-content: ${({ $justify }) => $justify || 'flex-start'};
  align-items: ${({ $align }) => $align || 'stretch'};
  flex-wrap: ${({ $wrap }) => $wrap || 'nowrap'};
  flex-direction: ${({ $direction }) => $direction || 'row'};
`;

export const MobileStack = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

/**
 * Pill. With $color it is a team bib: fill in the team colour, text always #0e100f.
 * Outline variant = team label on dark (text in the team colour).
 */
export const Badge = styled.span<{ $color?: string; $variant?: 'solid' | 'outline' }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({ $color, $variant, theme }) =>
    $variant === 'outline'
      ? css`
          background: transparent;
          border: 1px solid ${theme.colors.border};
          color: ${$color || theme.colors.text.primary};
        `
      : $color
        ? css`
            background: ${$color};
            color: ${theme.colors.onPrimary};
          `
        : css`
            background: ${theme.colors.secondary};
            color: ${theme.colors.text.primary};
          `}
`;

/** Counter pill: "13 матчів". */
export const Counter = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.full};

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

/** Empty state: dashed outline, invites to act. */
export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: ${({ theme }) => theme.spacing.lg};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 16px;
  line-height: 1.4;

  p:first-child {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.011em;
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  flex-wrap: wrap;

  @media (max-width: 600px) {
    width: 100%;

    & > button {
      flex: 1 1 auto;
      min-width: 0;
      white-space: normal;
      text-align: center;
    }
  }
`;

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  h1 {
    margin-bottom: 0;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const StatCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.md};
  text-align: center;

  .stat-value {
    font-size: 33px;
    font-weight: 600;
    font-style: italic;
    color: ${({ theme }) => theme.colors.text.primary};
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  .stat-label {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text.secondary};
    margin-top: ${({ theme }) => theme.spacing.xs};
  }
`;

export const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.secondary};
  border: none;
  color: ${({ theme }) => theme.colors.text.primary};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.secondaryHover};
  }
`;

export const Divider = styled.hr`
  border: none;
  height: 1px;
  background: ${({ theme }) => theme.colors.border};
  margin: ${({ theme }) => theme.spacing.lg} 0;
`;
