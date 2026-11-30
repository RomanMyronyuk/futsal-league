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
