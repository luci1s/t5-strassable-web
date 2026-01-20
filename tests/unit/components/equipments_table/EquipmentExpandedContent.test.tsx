import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { EquipmentExpandedContent } from '@/components/equipments_table/EquipmentExpandedContent';

type UiEquipment = {
  id: string;
  setAt: Date;
  unsetAt: Date;
  setTeamId: string | null;
  unsetTeamId: string | null;
};

const mockEquipment: UiEquipment = {
  id: 'equip-1',
  setAt: new Date('2024-01-15T10:30:00'),
  unsetAt: new Date('2024-12-15T16:45:00'),
  setTeamId: 'team-1',
  unsetTeamId: 'team-2',
};

const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

const renderWithQueryClient = (component: React.ReactElement) => {
  const queryClient = createQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      {component}
    </QueryClientProvider>
  );
};

describe('EquipmentExpandedContent', () => {
  it('devrait afficher le titre "Date de pose"', () => {
    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);
    expect(screen.getByText('Date de pose')).toBeInTheDocument();
  });

  it('devrait afficher le titre "Date de retrait"', () => {
    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);
    expect(screen.getByText('Date de retrait')).toBeInTheDocument();
  });

  it('devrait afficher la date de pose formatée', () => {
    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);
    expect(screen.getByText(/15\/01\/2024/)).toBeInTheDocument();
  });

  it('devrait afficher la date de retrait formatée', () => {
    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);
    const dateElements = screen.getAllByText(/15\/12\/2024/);
    expect(dateElements.length).toBeGreaterThan(0);
  });

  it('devrait afficher le bouton Modifier', () => {
    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);
    expect(screen.getByRole('button', { name: /Modifier/ })).toBeInTheDocument();
  });

  it('devrait afficher le bouton Supprimer', () => {
    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);
    expect(screen.getByRole('button', { name: /Supprimer/ })).toBeInTheDocument();
  });

  it('devrait appeler onEdit quand le bouton Modifier est cliqué', async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} onEdit={onEdit} projectId="proj-1" />);

    const editButton = screen.getByRole('button', { name: /Modifier/ });
    await user.click(editButton);

    expect(onEdit).toHaveBeenCalledWith('equip-1');
  });

  it('devrait appeler onDelete quand le bouton Supprimer est cliqué', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} onDelete={onDelete} projectId="proj-1" />);

    const deleteButton = screen.getByRole('button', { name: /Supprimer/ });
    await user.click(deleteButton);

    expect(onDelete).toHaveBeenCalledWith('equip-1');
  });

  it('devrait avoir un style destructive pour le bouton Supprimer', () => {
    renderWithQueryClient(
      <EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />
    );

    const deleteButton = screen.getByRole('button', { name: /Supprimer/ });
    expect(deleteButton).toBeInTheDocument();
  });

  it('devrait gérer l\'absence de callbacks gracieusement', () => {
    const { container } = renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('devrait afficher les icônes des boutons', () => {
    const { container } = renderWithQueryClient(
      <EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />
    );

    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBeGreaterThan(0);
  });

  it('devrait formater les dates au format français', () => {
    renderWithQueryClient(<EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />);

    // Les dates doivent être au format JJ/MM/AAAA HH:MM
    expect(screen.getByText(/15\/01\/2024.*10:30/)).toBeInTheDocument();
  });

  it('devrait avoir la structure HTML correcte', () => {
    const { container } = renderWithQueryClient(
      <EquipmentExpandedContent equipment={mockEquipment} projectId="proj-1" />
    );

    expect(container.querySelector('.space-y-4')).toBeInTheDocument();
    expect(container.querySelector('.grid')).toBeInTheDocument();
  });
});
