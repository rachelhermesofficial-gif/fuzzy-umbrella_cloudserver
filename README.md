# CloudServer Nuvio provider

Configure `CONFIG` in `providers/cloudserver.js` with your authorized media API endpoints. Movie requests use `id` and `type=movie`; TV requests also use `season` and `episode`. The API must return direct HTTPS HLS/MP4/MKV URLs in `stream_url`, `streamUrl`, `url`, or `play_url`. Arrays and `results`/`data` wrappers are supported. This adapter does not extract third-party embedded players or bypass access controls.

Upload the repository contents to GitHub and install `https://raw.githubusercontent.com/USERNAME/REPOSITORY/main/manifest.json` in a plugin-enabled Nuvio build. Publishing exposes the JS and any configuration in it; do not include private credentials.

Run `node test.js` for an offline mocked API test. Live Nuvio playback has not been verified.
