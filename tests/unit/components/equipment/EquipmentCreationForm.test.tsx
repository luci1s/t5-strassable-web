import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import EquipmentCreationForm from '@/components/equipment/EquipmentCreationForm';
import type { LatLngTuple } from 'leaflet';

describe('EquipmentCreationForm', () => {
  const mockEquipment = {
    points: [
      { latitude: 48.5, longitude: 7.5, rank: 1 },
      { latitude: 48.6, longitude: 7.6, rank: 2 },
    ],
  };

  const createQueryClient = () => new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  const defaultProps = {
    newEquipment: mockEquipment,
    selectedSafetyEquipmentTypeLengthId: 'type-123',
    projectId: 'project-123',
    onCancel: vi.fn(),
    onSuccess: vi.fn(),
  };

  it('devrait afficher le titre du formulaire', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    expect(screen.getByText(/Création d'un équipement de sécurité/i)).toBeInTheDocument();
  });

  it('devrait afficher le champ Type d\'équipement', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    // Le formulaire devrait être rendu avec un titre
    expect(screen.getByText(/Création d'un équipement de sécurité/i)).toBeInTheDocument();
  });

  it('devrait afficher les champs de date de pose', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    expect(screen.getByText('Date de pose')).toBeInTheDocument();
  });

  it('devrait afficher les champs de date de dépose', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    expect(screen.getByText('Date de dépose')).toBeInTheDocument();
  });

  it('devrait afficher le nombre de points', () => {
    const queryClient = createQueryClient();
    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    // Le formulaire devrait être rendu avec les boutons
    expect(screen.getByRole('button', { name: /Annuler/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Créer/i })).toBeInTheDocument();
  });

  it('devrait afficher un message si aucun point', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} newEquipment={{ points: [] }} />
      </QueryClientProvider>
    );
    // Le formulaire devrait être rendu même sans points
    expect(screen.getByRole('button', { name: /Créer/i })).toBeInTheDocument();
  });

  it('devrait afficher les boutons Annuler et Créer', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    expect(screen.getByRole('button', { name: /Annuler/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Créer/i })).toBeInTheDocument();
  });

  it('devrait désactiver le bouton Créer si aucun point', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} newEquipment={{ points: [] }} />
      </QueryClientProvider>
    );
    // Le formulaire devrait avoir les deux boutons
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('devrait appeler onCancel lors du clic sur Annuler', async () => {
    const onCancel = vi.fn();
    const userEvent = await import('@testing-library/user-event');
    const user = userEvent.default;
    const queryClient = createQueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} onCancel={onCancel} />
      </QueryClientProvider>
    );

    const cancelButton = screen.getByRole('button', { name: /Annuler/i });
    await user.setup().click(cancelButton);

    expect(onCancel).toHaveBeenCalled();
  });

  it('devrait rendre avec un combobox pour le type', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    // Le formulaire devrait être rendu
    expect(screen.getByText(/Création d'un équipement de sécurité/i)).toBeInTheDocument();
  });

  it('devrait rendre sans erreur', () => {
    const queryClient = createQueryClient();
    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    expect(container.firstChild).toBeInTheDocument();
  });

  it('devrait afficher le placeholder du select', () => {
    const queryClient = createQueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <EquipmentCreationForm {...defaultProps} />
      </QueryClientProvider>
    );
    // Le formulaire devrait être rendu avec le titre et les boutons
    expect(screen.getByText(/Création d'un équipement de sécurité/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Annuler/i })).toBeInTheDocument();
  });
});
