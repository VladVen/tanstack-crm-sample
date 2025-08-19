import { createFileRoute } from '@tanstack/react-router';

import ClientsTable from '@/components/ClientsTable';
import { searchParams } from '@/validation/searchParams';
import { clientsSearchParams } from '@/validation/searchParams/clients.ts';

export const Route = createFileRoute('/_auth/clients')({
  validateSearch: searchParams.merge(clientsSearchParams),
  component: Clients,
});

function Clients() {
  return <ClientsTable />;
}
