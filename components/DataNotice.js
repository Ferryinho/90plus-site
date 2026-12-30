const MSG = {
  'no-token': "Les données en direct s'afficheront dès que la clé football-data.org sera ajoutée au site.",
  rate: 'Trop de demandes en même temps : les données reviennent dans une minute.',
  http: 'Les données ne sont pas disponibles pour le moment.',
  network: 'Impossible de joindre le service de données pour le moment.',
};
export default function DataNotice({ error }) {
  return <p className="notice">{MSG[error] || MSG.http}</p>;
}
