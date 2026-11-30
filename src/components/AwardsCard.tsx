import React from 'react';
import styled from 'styled-components';
import { Card, Subtitle } from '@/components/UI';
import { PlayerLink } from '@/components/PlayerLink';
import { Award } from '@/lib/seasons';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

const Item = styled.div`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: 14px;

  .head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  .icon {
    font-size: 20px;
  }
  .names {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 18px;
    font-weight: 700;
    margin: 6px 0 2px;
  }
  .value {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const AwardsCard: React.FC<{ awards: Award[]; title: string; playerName: (id: string) => string }> = ({
  awards,
  title,
  playerName,
}) => {
  if (awards.length === 0) return null;
  return (
    <Card>
      <Subtitle>{title}</Subtitle>
      <Grid>
        {awards.map(a => (
          <Item key={a.id}>
            <div className="head">
              <span className="icon">{a.icon}</span>
              {a.title}
            </div>
            <div className="names">
              {a.winners.map((group, i) => (
                <React.Fragment key={group.join('+')}>
                  {i > 0 && ', '}
                  {group.map((id, j) => (
                    <React.Fragment key={id}>
                      {j > 0 && ' + '}
                      <PlayerLink playerId={id}>{playerName(id)}</PlayerLink>
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
            </div>
            <div className="value">{a.value}</div>
          </Item>
        ))}
      </Grid>
    </Card>
  );
};
