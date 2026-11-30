import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const StyledLink = styled(Link)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

/** Player name linking to their profile page. */
export const PlayerLink: React.FC<{ playerId: string; children: React.ReactNode }> = ({
  playerId,
  children,
}) => <StyledLink to={`/players/${playerId}`}>{children}</StyledLink>;

/**
 * Name on two lines in tables: first name, then surname ("Йосип / Стрілецький").
 * Single-word names stay on one line.
 */
export const TwoLineName: React.FC<{ name: string; align?: 'start' | 'end' }> = ({ name, align = 'start' }) => {
  const trimmed = name.trim();
  const i = trimmed.indexOf(' ');
  if (i < 0) return <>{trimmed}</>;
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: `flex-${align}`, lineHeight: 1.15 }}>
      <span>{trimmed.slice(0, i)}</span>
      <span>{trimmed.slice(i + 1)}</span>
    </span>
  );
};
