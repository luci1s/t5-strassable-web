import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AttentionPointCreationForm from '@/components/attention-point/AttentionPointCreationForm';

describe('AttentionPointCreationForm', () => {
  const mockPointDto = {
    latitude: 48.5,
    longitude: 7.5,
  };

  const defaultProps = {
    pointDto: mockPointDto,
    setNewAttentionPointPosition: vi.fn(),
    attentionPoints: [],
    setAttentionPoints: vi.fn(),
    setDrawingMode: vi.fn(),
    projectId: 'project-123',
  };

  it('devrait afficher le titre du formulaire', () => {
    render(<AttentionPointCreationForm {...defaultProps} />);
    expect(screen.getByText(/Création d'un point d'attention/i)).toBeInTheDocument();
  });

  it('devrait afficher le champ Description', () => {
    render(<AttentionPointCreationForm {...defaultProps} />);
    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('devrait afficher les boutons Annuler et Créer', () => {
    render(<AttentionPointCreationForm {...defaultProps} />);
    expect(screen.getByRole('button', { name: /Annuler/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Créer/i })).toBeInTheDocument();
  });

  it('devrait appeler setDrawingMode(null) lors du clic sur Annuler', async () => {
    const user = userEvent.setup();
    const setDrawingMode = vi.fn();

    render(
      <AttentionPointCreationForm
        {...defaultProps}
        setDrawingMode={setDrawingMode}
      />
    );

    await user.click(screen.getByRole('button', { name: /Annuler/i }));
    expect(setDrawingMode).toHaveBeenCalledWith(null);
  });

  it('devrait appeler setNewAttentionPointPosition(null) lors du clic sur Annuler', async () => {
    const user = userEvent.setup();
    const setNewAttentionPointPosition = vi.fn();

    render(
      <AttentionPointCreationForm
        {...defaultProps}
        setNewAttentionPointPosition={setNewAttentionPointPosition}
      />
    );

    await user.click(screen.getByRole('button', { name: /Annuler/i }));
    expect(setNewAttentionPointPosition).toHaveBeenCalledWith(null);
  });

  it('devrait appeler setAttentionPoints avec un nouveau point lors de la soumission', async () => {
    const user = userEvent.setup();
    const setAttentionPoints = vi.fn();
    const existingPoints = [
      {
        id: 'ap-1',
        description: 'Point existant',
        projectId: 'project-123',
        pointId: 'p-1',
        createdAt: '123',
        point: {
          id: 'p-1',
          type: 'ATTENTION_POINT' as const,
          latitude: 48.5,
          longitude: 7.5,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    ];

    render(
      <AttentionPointCreationForm
        {...defaultProps}
        attentionPoints={existingPoints}
        setAttentionPoints={setAttentionPoints}
      />
    );

    const descriptionInput = screen.getByRole('textbox');
    await user.type(descriptionInput, 'Nouveau point');

    const createButton = screen.getByRole('button', { name: /Créer/i });
    await user.click(createButton);

    expect(setAttentionPoints).toHaveBeenCalled();
    const callArg = setAttentionPoints.mock.calls[0][0];
    expect(callArg.length).toBe(2); // 1 existant + 1 nouveau
    expect(callArg[1].description).toBe('Nouveau point');
  });

  it('devrait réinitialiser le formulaire après soumission', async () => {
    const user = userEvent.setup();
    const setDrawingMode = vi.fn();

    render(
      <AttentionPointCreationForm
        {...defaultProps}
        setDrawingMode={setDrawingMode}
      />
    );

    const descriptionInput = screen.getByRole('textbox');
    await user.type(descriptionInput, 'Test');

    const createButton = screen.getByRole('button', { name: /Créer/i });
    await user.click(createButton);

    expect(setDrawingMode).toHaveBeenCalledWith(null);
  });

  it('devrait rendre sans erreur', () => {
    const { container } = render(<AttentionPointCreationForm {...defaultProps} />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
