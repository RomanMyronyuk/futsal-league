import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { collection, deleteDoc, deleteField, doc, onSnapshot, setDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '@/config/firebase';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import {
  Container,
  Title,
  Card,
  Subtitle,
  Button,
  Input,
  Label,
  FormGroup,
  Select,
  Table,
  TableWrapper,
  Th,
  Td,
  Tr,
  EmptyState,
  PageHeader,
  ButtonGroup,
  MobileStack,
} from '@/components/UI';
import { Season, UserProfile } from '@/types';
import { filterBySeason } from '@/lib/seasons';
import { findIncompleteDays } from '@/lib/lineups';
import { SORT_LABELS, SortOrder, sortByCreated } from '@/lib/sort';

const Tabs = styled.div`
  display: flex;
  gap: 4px;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Tab = styled.button<{ $active: boolean }>`
  padding: 10px 20px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({ $active, theme }) => ($active ? theme.colors.secondary : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.text.primary : theme.colors.text.secondary)};
`;

const Hint = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const RoleBadge = styled.span<{ $admin: boolean }>`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({ $admin, theme }) => ($admin ? theme.colors.primaryLight : theme.colors.backgroundSecondary)};
  color: ${({ $admin, theme }) => ($admin ? theme.colors.primary : theme.colors.text.secondary)};
`;

const Muted = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

/** On phones each row becomes a small card (no horizontal scroll). */
const StackTable = styled(Table)`
  @media (max-width: 600px) {
    thead {
      display: none;
    }
    tr {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
      padding: 14px 0;
      border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    }
    tr:last-child {
      border-bottom: none;
    }
    td {
      display: block;
      padding: 0;
      border: none;
      text-align: left !important;
    }
    /* first cell (name/day) takes the full row */
    td:first-child {
      flex: 1 1 100%;
    }
    select {
      min-width: 0 !important;
    }
  }
`;

type AdminTab = 'users' | 'seasons' | 'lineups';

const fmt = (iso: string) => new Date(iso).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short', year: 'numeric' });

// ---------------------------------------------------------------------------
// Users & roles
// ---------------------------------------------------------------------------
const UsersTab: React.FC = () => {
  const { user } = useAuth();
  const { players } = useApp();
  const [users, setUsers] = useState<UserProfile[] | null>(null);
  const [adminIds, setAdminIds] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('name');

  useEffect(() => {
    const unsubUsers = onSnapshot(
      collection(db, 'users'),
      snap =>
        setUsers(snap.docs.map(d => ({ uid: d.id, ...d.data() })) as UserProfile[]),
      err => {
        console.error('Error loading users:', err);
        setUsers([]);
      }
    );
    const unsubAdmins = onSnapshot(collection(db, 'admins'), snap => setAdminIds(new Set(snap.docs.map(d => d.id))));
    return () => {
      unsubUsers();
      unsubAdmins();
    };
  }, []);

  const act = async (uid: string, fn: () => Promise<unknown>) => {
    setBusy(uid);
    try {
      await fn();
    } catch (err) {
      console.error(err);
      alert('Не вдалося зберегти зміни');
    } finally {
      setBusy(null);
    }
  };

  const linkPlayer = (u: UserProfile, playerId: string) =>
    act(u.uid, () => updateDoc(doc(db, 'users', u.uid), { playerId: playerId || deleteField() }));

  const grantAdmin = (u: UserProfile) => {
    if (!window.confirm(`Зробити ${u.displayName} адміністратором? Він зможе змінювати всі дані ліги.`)) return;
    return act(u.uid, () =>
      setDoc(doc(db, 'admins', u.uid), { email: u.email ?? '', grantedBy: user!.uid, grantedAt: Date.now() })
    );
  };

  const revokeAdmin = (u: UserProfile) => {
    if (!window.confirm(`Забрати права адміністратора в ${u.displayName}?`)) return;
    return act(u.uid, () => deleteDoc(doc(db, 'admins', u.uid)));
  };

  const removeUser = (u: UserProfile, isAdmin: boolean) => {
    const warning =
      `Видалити користувача ${u.displayName}${u.email ? ` (${u.email})` : ''}?` +
      (isAdmin ? '\nВін також втратить права адміністратора.' : '') +
      (u.playerId ? '\nПрив\'язку до гравця буде знято; сам гравець і його статистика залишаться.' : '') +
      '\n\nЯкщо він знову увійде, акаунт з\'явиться в списку заново (без прив\'язки та прав).';
    if (!window.confirm(warning)) return;
    return act(u.uid, () => {
      const batch = writeBatch(db);
      if (isAdmin) batch.delete(doc(db, 'admins', u.uid));
      batch.delete(doc(db, 'users', u.uid));
      return batch.commit();
    });
  };

  if (users === null) return <Hint>Завантаження...</Hint>;

  const sortedUsers = sortByCreated(users, sortOrder, u => u.displayName);
  const linkedTo = new Map(users.filter(u => u.playerId).map(u => [u.playerId!, u]));
  const playerName = (id?: string) => players.find(p => p.id === id)?.name;

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <Subtitle style={{ margin: 0 }}>Користувачі ({users.length})</Subtitle>
        <Select
          aria-label="Сортування користувачів"
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value as SortOrder)}
          style={{ width: 'auto' }}
        >
          {(Object.keys(SORT_LABELS) as SortOrder[]).map(o => (
            <option key={o} value={o}>{SORT_LABELS[o]}</option>
          ))}
        </Select>
      </div>
      <Hint>
        Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився
        «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати (і себе видалити) не можна.
      </Hint>
      {users.length === 0 ? (
        <EmptyState>
          <p>Ще ніхто не зареєструвався</p>
        </EmptyState>
      ) : (
        <TableWrapper>
          <StackTable>
            <thead>
              <tr>
                <Th>Користувач</Th>
                <Th>Гравець</Th>
                <Th>Роль</Th>
                <Th style={{ textAlign: 'right' }}>Дії</Th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map(u => {
                const isAdmin = adminIds.has(u.uid);
                const isMe = u.uid === user?.uid;
                return (
                  <Tr key={u.uid}>
                    <Td>
                      <strong>{u.displayName}</strong>
                      {isMe && <Muted as="span"> (ви)</Muted>}
                      <Muted>{u.email ?? '—'}</Muted>
                      {u.createdAt && <Muted>з {new Date(u.createdAt).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short', year: 'numeric' })}</Muted>}
                    </Td>
                    <Td>
                      <Select
                        aria-label={`Гравець для ${u.displayName}`}
                        value={u.playerId ?? ''}
                        disabled={busy === u.uid}
                        onChange={e => linkPlayer(u, e.target.value)}
                        style={{ minWidth: '180px' }}
                      >
                        <option value="">— не прив'язано —</option>
                        {players
                          .slice()
                          .sort((a, b) => a.name.localeCompare(b.name, 'uk'))
                          .map(p => {
                            const other = linkedTo.get(p.id);
                            return (
                              <option key={p.id} value={p.id}>
                                {p.name}
                                {other && other.uid !== u.uid ? ` (вже: ${other.displayName})` : ''}
                              </option>
                            );
                          })}
                      </Select>
                      {u.playerId && !playerName(u.playerId) && <Muted>Гравця видалено</Muted>}
                    </Td>
                    <Td>
                      <RoleBadge $admin={isAdmin}>{isAdmin ? '⚙️ Адмін' : 'Гравець'}</RoleBadge>
                    </Td>
                    <Td style={{ textAlign: 'right' }}>
                      <ButtonGroup style={{ justifyContent: 'flex-end', flexWrap: 'nowrap' }}>
                        {isAdmin ? (
                          <Button
                            $variant="ghost"
                            $size="sm"
                            disabled={isMe || busy === u.uid}
                            title={isMe ? 'Свої права забрати не можна' : undefined}
                            onClick={() => revokeAdmin(u)}
                          >
                            Забрати адміна
                          </Button>
                        ) : (
                          <Button $variant="secondary" $size="sm" disabled={busy === u.uid} onClick={() => grantAdmin(u)}>
                            Зробити адміном
                          </Button>
                        )}
                        <Button
                          $variant="danger"
                          $size="sm"
                          aria-label={`Видалити ${u.displayName}`}
                          disabled={isMe || busy === u.uid}
                          title={isMe ? 'Себе видалити не можна' : 'Видалити користувача'}
                          onClick={() => removeUser(u, isAdmin)}
                        >
                          ✕
                        </Button>
                      </ButtonGroup>
                    </Td>
                  </Tr>
                );
              })}
            </tbody>
          </StackTable>
        </TableWrapper>
      )}
    </Card>
  );
};

// ---------------------------------------------------------------------------
// Seasons
// ---------------------------------------------------------------------------
const SeasonsTab: React.FC = () => {
  const { seasons, gameDays, addSeason, updateSeason, deleteSeason } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const dates = gameDays.map(d => d.date).sort();
  const reset = () => {
    setEditingId(null);
    setName('');
    setStartDate('');
    setEndDate('');
  };

  const startEdit = (s: Season) => {
    setEditingId(s.id);
    setName(s.name);
    setStartDate(s.startDate);
    setEndDate(s.endDate);
  };

  const fillYear = (year: number) => {
    setName(String(year));
    setStartDate(`${year}-01-01`);
    setEndDate(`${year}-12-31`);
  };

  const fillAllSoFar = () => {
    if (dates.length === 0) return;
    setName(`${dates[0].slice(0, 4)}/${dates[dates.length - 1].slice(2, 4)}`);
    setStartDate(dates[0]);
    setEndDate(dates[dates.length - 1]);
  };

  const overlaps = seasons.filter(
    s => s.id !== editingId && startDate && endDate && s.startDate <= endDate && startDate <= s.endDate
  );
  const valid = name.trim() && startDate && endDate && startDate <= endDate;

  const save = async () => {
    if (!valid) return;
    const data = { name: name.trim(), startDate, endDate };
    if (editingId) await updateSeason(editingId, data);
    else await addSeason(data);
    reset();
  };

  const year = new Date().getFullYear();

  return (
    <>
      <Card>
        <Subtitle>{editingId ? '✏️ Редагувати сезон' : '🆕 Новий сезон'}</Subtitle>
        <Hint>Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном.</Hint>
        <ButtonGroup style={{ marginBottom: '16px' }}>
          <Button type="button" $variant="ghost" $size="sm" onClick={() => fillYear(year)}>
            {year} рік
          </Button>
          <Button type="button" $variant="ghost" $size="sm" onClick={() => fillYear(year + 1)}>
            {year + 1} рік
          </Button>
          {dates.length > 0 && (
            <Button type="button" $variant="ghost" $size="sm" onClick={fillAllSoFar}>
              Від першого до останнього дня
            </Button>
          )}
        </ButtonGroup>
        <FormGroup>
          <Label>Назва</Label>
          <Input value={name} onChange={e => setName(e.target.value)} placeholder="Наприклад: Сезон 2026" maxLength={60} />
        </FormGroup>
        <MobileStack>
          <FormGroup style={{ flex: 1 }}>
            <Label>Початок</Label>
            <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
          </FormGroup>
          <FormGroup style={{ flex: 1 }}>
            <Label>Кінець</Label>
            <Input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
          </FormGroup>
        </MobileStack>
        {startDate && endDate && startDate > endDate && <Hint style={{ color: '#ff8a7a' }}>Кінець раніше за початок</Hint>}
        {overlaps.length > 0 && (
          <Hint style={{ color: '#ffc933' }}>⚠️ Перетинається з: {overlaps.map(s => s.name).join(', ')}</Hint>
        )}
        {valid && (
          <Hint>
            Ігрових днів у цьому діапазоні: {filterBySeason(gameDays, { id: '', name, startDate, endDate }).length}
          </Hint>
        )}
        <ButtonGroup>
          <Button onClick={save} disabled={!valid}>
            {editingId ? '✓ Зберегти' : '+ Створити сезон'}
          </Button>
          {editingId && (
            <Button $variant="ghost" onClick={reset}>
              Скасувати
            </Button>
          )}
        </ButtonGroup>
      </Card>

      <Card>
        <Subtitle>Сезони ({seasons.length})</Subtitle>
        {seasons.length === 0 ? (
          <EmptyState>
            <p>Сезонів ще немає</p>
            <p>Поки їх немає, вся статистика рахується за весь час</p>
          </EmptyState>
        ) : (
          <TableWrapper>
            <StackTable>
              <thead>
                <tr>
                  <Th>Назва</Th>
                  <Th>Дати</Th>
                  <Th style={{ textAlign: 'center' }}>Днів</Th>
                  <Th style={{ textAlign: 'right' }}>Дії</Th>
                </tr>
              </thead>
              <tbody>
                {seasons.map(s => (
                  <Tr key={s.id}>
                    <Td>
                      <strong>{s.name}</strong>
                    </Td>
                    <Td>
                      {fmt(s.startDate)} — {fmt(s.endDate)}
                    </Td>
                    <Td style={{ textAlign: 'center' }}>{filterBySeason(gameDays, s).length}</Td>
                    <Td style={{ textAlign: 'right' }}>
                      <ButtonGroup style={{ justifyContent: 'flex-end' }}>
                        <Button $variant="secondary" $size="sm" onClick={() => startEdit(s)}>
                          ✎
                        </Button>
                        <Button
                          $variant="danger"
                          $size="sm"
                          onClick={() => window.confirm(`Видалити сезон «${s.name}»? Ігрові дні залишаться.`) && deleteSeason(s.id)}
                        >
                          ✕
                        </Button>
                      </ButtonGroup>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </StackTable>
          </TableWrapper>
        )}
      </Card>
    </>
  );
};

// ---------------------------------------------------------------------------
// Line-up completeness
// ---------------------------------------------------------------------------
const LineupsTab: React.FC = () => {
  const { gameDays, teams } = useApp();
  const navigate = useNavigate();
  const incomplete = findIncompleteDays(gameDays);
  const played = gameDays.filter(d => d.matches.length > 0);
  const totalMatches = played.reduce((s, d) => s + d.matches.length, 0);
  const badMatches = incomplete.reduce((s, d) => s + d.report.incompleteMatches, 0);
  const teamName = (id: string) => teams.find(t => t.id === id)?.name ?? '?';

  return (
    <Card>
      <Subtitle>Неповні склади</Subtitle>
      <Hint>
        Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у {badMatches} з {totalMatches} матчів
        ({totalMatches ? Math.round((badMatches / totalMatches) * 100) : 0}%) невідомий склад однієї з команд. Доповніть
        склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що
        грав за неї весь день.
      </Hint>
      {incomplete.length === 0 ? (
        <EmptyState>
          <p>🎉 Усі склади повні</p>
        </EmptyState>
      ) : (
        <TableWrapper>
          <StackTable>
            <thead>
              <tr>
                <Th>День</Th>
                <Th style={{ textAlign: 'center' }}>Матчів без складу</Th>
                <Th>Чого бракує</Th>
                <Th style={{ textAlign: 'right' }} />
              </tr>
            </thead>
            <tbody>
              {incomplete.map(({ day, report }) => (
                <Tr key={day.id}>
                  <Td>
                    <strong>{day.name}</strong>
                    <Muted>{fmt(day.date)}</Muted>
                  </Td>
                  <Td style={{ textAlign: 'center' }}>
                    {report.incompleteMatches} / {report.matches}
                  </Td>
                  <Td>
                    {report.missingTeamIds.length > 0 && (
                      <Muted>Немає гравців: {report.missingTeamIds.map(teamName).join(', ')}</Muted>
                    )}
                    {report.thinTeams.length > 0 && (
                      <Muted>Мало: {report.thinTeams.map(t => `${teamName(t.teamId)} (${t.players})`).join(', ')}</Muted>
                    )}
                  </Td>
                  <Td style={{ textAlign: 'right' }}>
                    <Button $size="sm" $variant="secondary" onClick={() => navigate(`/game-day/${day.id}/edit`)}>
                      ✏️ Доповнити
                    </Button>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </StackTable>
        </TableWrapper>
      )}
      {played.length > 0 && (
        <Hint style={{ marginTop: 16, marginBottom: 0 }}>
          Повних днів: {played.length - incomplete.length} з {played.length}
        </Hint>
      )}
    </Card>
  );
};

export const AdminPage: React.FC = () => {
  const { isAdmin, isLoading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<AdminTab>('users');

  useEffect(() => {
    if (!isLoading && !isAdmin) navigate('/');
  }, [isAdmin, isLoading, navigate]);

  if (!isAdmin) return null;

  return (
    <Container>
      <PageHeader>
        <Title style={{ margin: 0 }}>Адміністрування</Title>
      </PageHeader>
      <Tabs>
        <Tab $active={tab === 'users'} onClick={() => setTab('users')}>
          👥 Користувачі
        </Tab>
        <Tab $active={tab === 'seasons'} onClick={() => setTab('seasons')}>
          📅 Сезони
        </Tab>
        <Tab $active={tab === 'lineups'} onClick={() => setTab('lineups')}>
          📋 Склади
        </Tab>
      </Tabs>
      {tab === 'users' ? <UsersTab /> : tab === 'seasons' ? <SeasonsTab /> : <LineupsTab />}
    </Container>
  );
};
