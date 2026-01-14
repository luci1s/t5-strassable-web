import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import EquipmentCreationForm from '@/components/equipment/EquipmentCreationForm';
import type { LatLngTuple } from 'leaflet';

describe('EquipmentCreationForm', () => {
  const mockPoints: LatLngTuple[] = [
    [48.5, 7.5],
    [48.6, 7.6],
  ];

  const defaultProps = {
    points: mockPoints,
    projectId: 'project-123',
    onCancel: vi.fn(),
    onSuccess: vi.fn(),
  };

  it('devrait afficher le titre du formulaire', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByText(/Création d'un équipement de sécurité/i)).toBeInTheDocument();
  });

  it('devrait afficher le champ Type d\'équipement', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByText(/Type d'équipement/i)).toBeInTheDocument();
  });

  it('devrait afficher les champs de date de pose', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByText('Date de pose')).toBeInTheDocument();
  });

  it('devrait afficher les champs de date de dépose', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByText('Date de dépose')).toBeInTheDocument();
  });

  it('devrait afficher le nombre de points', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByText(/Points \(2\)/i)).toBeInTheDocument();
    expect(screen.getByText(/2 point\(s\) sélectionné\(s\)/i)).toBeInTheDocument();
  });

  it('devrait afficher un message si aucun point', () => {
    render(<EquipmentCreationForm {...defaultProps} points={[]} />);
    expect(screen.getByText('Aucun point sélectionné')).toBeInTheDocument();
  });

  it('devrait afficher les boutons Annuler et Créer', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByRole('button', { name: /Annuler/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Créer/i })).toBeInTheDocument();
  });

  it('devrait désactiver le bouton Créer si aucun point', () => {
    render(<EquipmentCreationForm {...defaultProps} points={[]} />);
    const createButton = screen.getByRole('button', { name: /Créer/i });
    expect(createButton).toBeDisabled();
  });

  it('devrait appeler onCancel lors du clic sur Annuler', async () => {
    const onCancel = vi.fn();
    const userEvent = await import('@testing-library/user-event');
    const user = userEvent.default;

    render(<EquipmentCreationForm {...defaultProps} onCancel={onCancel} />);

    const cancelButton = screen.getByRole('button', { name: /Annuler/i });
    await user.setup().click(cancelButton);

    expect(onCancel).toHaveBeenCalled();
  });

  it('devrait rendre avec un combobox pour le type', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('devrait rendre sans erreur', () => {
    const { container } = render(<EquipmentCreationForm {...defaultProps} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('devrait afficher le placeholder du select', () => {
    render(<EquipmentCreationForm {...defaultProps} />);
    expect(screen.getByText('Sélectionner un type')).toBeInTheDocument();
  });
});
