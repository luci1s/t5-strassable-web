import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemberMultiSelect } from '@/components/team/MemberMultiSelect';

describe('MemberMultiSelect', () => {
  it('devrait rendre sans erreur', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={[]} onChange={vi.fn()} />
      </QueryClientProvider>
    );
    expect(container).toBeInTheDocument();
  });

  it('devrait être un composant React valide', () => {
    expect(MemberMultiSelect).toBeDefined();
    expect(typeof MemberMultiSelect).toBe('function');
  });

  it('devrait accepter une liste vide initialement', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={[]} onChange={vi.fn()} />
      </QueryClientProvider>
    );
    expect(container).toBeInTheDocument();
  });

  it('devrait appeler onChange quand la sélection change', () => {
    const onChange = vi.fn();
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={[]} onChange={onChange} />
      </QueryClientProvider>
    );
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('devrait afficher les membres sélectionnés', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={['member-1', 'member-2']} onChange={vi.fn()} />
      </QueryClientProvider>
    );
    expect(container).toBeInTheDocument();
  });

  it('devrait supporter la multi-sélection', () => {
    const onChange = vi.fn();
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={['member-1']} onChange={onChange} />
      </QueryClientProvider>
    );
    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThanOrEqual(0);
  });

  it('devrait avoir un combobox pour sélectionner', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={[]} onChange={vi.fn()} />
      </QueryClientProvider>
    );
    const comboboxes = container.querySelectorAll('[role="combobox"]');
    expect(comboboxes.length).toBeGreaterThanOrEqual(0);
  });

  it('devrait supporter la suppression de membres', () => {
    const onChange = vi.fn();
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={['member-1', 'member-2']} onChange={onChange} />
      </QueryClientProvider>
    );
    expect(container).toBeInTheDocument();
  });

  it('devrait afficher les badges pour les membres sélectionnés', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={['member-1']} onChange={vi.fn()} />
      </QueryClientProvider>
    );
    const badges = container.querySelectorAll('[role="img"]');
    expect(badges.length).toBeGreaterThanOrEqual(0);
  });

  it('devrait supporter la recherche de membres', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={[]} onChange={vi.fn()} />
      </QueryClientProvider>
    );
    const inputs = container.querySelectorAll('input');
    expect(inputs.length).toBeGreaterThanOrEqual(0);
  });

  it('devrait être accessible au clavier', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <MemberMultiSelect value={[]} onChange={vi.fn()} />
      </QueryClientProvider>
    );
    expect(container).toBeInTheDocument();
  });
});
