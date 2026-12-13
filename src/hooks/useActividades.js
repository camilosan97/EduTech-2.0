import { useState, useMemo } from 'react';

export function useActividades(initialData = []) {
  const [actividades, setActividades] = useState(initialData);
  const [filtroEstado, setFiltroEstado] = useState('TODOS');

  const actividadesFiltradas = useMemo(() => {
    if (filtroEstado === 'TODOS') return actividades;
    return actividades.filter((act) => act.estado === filtroEstado);
  }, [actividades, filtroEstado]);

  const registrarEntrega = (idActividad, archivoNombre) => {
    setActividades((prev) =>
      prev.map((act) =>
        act.id === idActividad
          ? { ...act, estado: 'ENTREGADO', archivo: archivoNombre }
          : act
      )
    );
  };

  return {
    actividadesFiltradas,
    filtroEstado,
    setFiltroEstado,
    registrarEntrega,
  };
}