'use strict';
// Configure an API you control and are authorized to distribute media from.
var CONFIG = { movieApi: 'https://cluster.watchkar.com/hdseach.php', tvApi: 'https://cluster.watchkar.com/hdmtv.php' };
function normalize(data) {
  if (!data) return [];
  if (Array.isArray(data)) return data.filter(function(x){return x && typeof x === 'object';});
  if (data.results) return normalize(data.results);
  if (data.data) return normalize(data.data);
  return [data];
}
function getStreams(tmdbId, mediaType, season, episode) {
  var tv = mediaType === 'tv' || mediaType === 'series';
  if (!/^\d+$/.test(String(tmdbId))) return Promise.resolve([]);
  var api = tv ? CONFIG.tvApi : CONFIG.movieApi;
  var query = '?id=' + encodeURIComponent(tmdbId) + '&type=' + (tv ? 'tv' : 'movie');
  if (tv) {
    if (!/^\d+$/.test(String(season)) || !/^\d+$/.test(String(episode))) return Promise.resolve([]);
    query += '&season=' + encodeURIComponent(season) + '&episode=' + encodeURIComponent(episode);
  }
  return fetch(api + query, {headers:{Accept:'application/json'}}).then(function(r){
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }).then(function(data){
    var seen = Object.create(null);
    return normalize(data).reduce(function(out,item){
      var url = item.stream_url || item.streamUrl || item.url || item.play_url;
      if (typeof url !== 'string' || !/^https:\/\//i.test(url) || !/\.(m3u8|mp4|mkv)(?:[?#]|$)/i.test(url) || seen[url]) return out;
      seen[url] = true;
      out.push({name:'CloudServer',title:String(item.title || item.name || 'CloudServer'),url:url,quality:String(item.quality || 'Multi'),headers:item.headers || {}});
      return out;
    },[]);
  }).catch(function(){return [];});
}
module.exports = {getStreams:getStreams};
