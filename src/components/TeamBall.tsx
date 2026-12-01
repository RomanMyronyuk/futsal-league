import styled from 'styled-components';

/** Small ball in the colour of the team the goal was scored for. */
export const TeamBall = styled.span<{ $color: string }>`
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 5px;
  border-radius: 50%;
  vertical-align: 0;
  background: ${({ $color }) => $color};
  box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.surface};
  flex-shrink: 0;
`;
