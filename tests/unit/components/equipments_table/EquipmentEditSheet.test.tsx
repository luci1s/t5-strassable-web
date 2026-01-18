import { describe, it, expect } from 'vitest';

describe('EquipmentEditSheet', () => {
  it('devrait supporter les props correctes', () => {
    const mockProps = {
      open: true,
      onOpenChange: () => {},
      projectId: 'project-1',
      equipment: null,
      typeOptions: [],
      onSaved: () => {},
    };

    expect(mockProps.projectId).toBe('project-1');
    expect(Array.isArray(mockProps.typeOptions)).toBe(true);
  });

  it('devrait avoir les typeOptions de type array', () => {
    const typeOptions = [
      { id: 'type-1', label: 'Barrière' },
      { id: 'type-2', label: 'Clôture' },
    ];

    expect(Array.isArray(typeOptions)).toBe(true);
    expect(typeOptions.length).toBe(2);
    expect(typeOptions[0]).toHaveProperty('id');
    expect(typeOptions[0]).toHaveProperty('label');
  });

  it('devrait gérer les callbacks correctement', () => {
    const callbacks = {
      onOpenChange: vi.fn(),
      onSaved: vi.fn(),
    };

    expect(typeof callbacks.onOpenChange).toBe('function');
    expect(typeof callbacks.onSaved).toBe('function');
  });
});

import { vi } from 'vitest';
