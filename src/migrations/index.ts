import * as migration_20260906_183731_initial from './20260906_183731_initial';
import * as migration_20261229_112655_payload_3_97 from './20261229_112655_payload_3_97';
import * as migration_20261229_121854_payload_3_97_media from './20261229_121854_payload_3_97_media';

export const migrations = [
  {
    up: migration_20260906_183731_initial.up,
    down: migration_20260906_183731_initial.down,
    name: '20260906_183731_initial',
  },
  {
    up: migration_20261229_112655_payload_3_97.up,
    down: migration_20261229_112655_payload_3_97.down,
    name: '20261229_112655_payload_3_97',
  },
  {
    up: migration_20261229_121854_payload_3_97_media.up,
    down: migration_20261229_121854_payload_3_97_media.down,
    name: '20261229_121854_payload_3_97_media'
  },
];
