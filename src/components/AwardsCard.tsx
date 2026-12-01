import React from 'react';
import styled from 'styled-components';
import { Card, Subtitle } from '@/components/UI';
import { PlayerLink } from '@/components/PlayerLink';
import { Award } from '@/lib/seasons';

const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  ${Subtitle} {
    margin: 0;
  }
  .hint {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

const Item = styled.div`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 16px;
  transition: border-color ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.text.secondary};
  }

  .top {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .medal {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 22px;
    background: ${({ theme }) => theme.colors.surfaceElevated};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.border}, 0 0 0 4px ${({ theme }) => theme.colors.backgroundSecondary},
      0 0 0 5px rgba(255, 252, 225, 0.18);
  }
  .title {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
  .names {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    margin-top: 2px;
  }
  .value {
    margin-top: 14px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 22px;
    font-weight: 700;
    font-style: italic;
    color: ${({ theme }) => theme.colors.text.primary};
  }
  .runner {
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid ${({ theme }) => theme.colors.borderLight};
    font-size: 13px;
    color: ${({ theme }) => theme.colors.text.secondary};
    display: flex;
    justify-content: space-between;
    gap: 8px;

    a {
      color: ${({ theme }) => theme.colors.text.muted};
    }
  }
  .value + .runner {
    margin-top: 12px;
  }
`;

const Names: React.FC<{ groups: string[][]; playerName: (id: string) => string }> = ({ groups, playerName }) => (
  <>
    {groups.map((group, i) => (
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
  </>
);

export const AwardsCard: React.FC<{ awards: Award[]; title: string; playerName: (id: string) => string }> = ({
  awards,
  title,
  playerName,
}) => {
  if (awards.length === 0) return null;
  return (
    <Card>
      <Head>
        <Subtitle>🏆 {title}</Subtitle>
        <span className="hint">Нічиї ділять нагороду</span>
      </Head>
      <Grid>
        {awards.map(a => (
          <Item key={a.id}>
            <div className="top">
              <span className="medal" aria-hidden="true">
                {a.icon}
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="title">{a.title}</div>
                <div className="names">
                  <Names groups={a.winners} playerName={playerName} />
                </div>
              </div>
            </div>
            <div className="value">{a.value}</div>
            {a.runnerUp && (
              <div className="runner">
                <span>
                  2-ге: <Names groups={a.runnerUp.ids.map(id => [id])} playerName={playerName} />
                </span>
                <span>{a.runnerUp.value}</span>
              </div>
            )}
          </Item>
        ))}
      </Grid>
    </Card>
  );
};
