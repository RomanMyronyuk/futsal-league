import React from 'react';
import styled from 'styled-components';
import { useApp } from '@/context/AppContext';

const Wrapper = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text.secondary};

  select {
    padding: 8px 12px;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text.primary};
    font-weight: 600;
    font-size: 14px;
  }
`;

const fmt = (iso: string) => new Date(iso).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short', year: 'numeric' });

/** Season filter shared by stats, chemistry and records pages. Hidden until seasons exist. */
export const SeasonSelector: React.FC = () => {
  const { seasons, selectedSeasonId, setSelectedSeasonId } = useApp();
  if (seasons.length === 0) return null;
  const current = seasons.find(s => s.id === selectedSeasonId);
  return (
    <Wrapper title={current ? `${fmt(current.startDate)} — ${fmt(current.endDate)}` : 'Уся історія'}>
      📅 Сезон
      <select value={selectedSeasonId} onChange={e => setSelectedSeasonId(e.target.value)} aria-label="Сезон">
        <option value="">Весь час</option>
        {seasons.map(s => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>
    </Wrapper>
  );
};
