import { Fragment } from 'react'
import { MapContainer, TileLayer, Marker, Tooltip } from 'react-leaflet'
import L from 'leaflet'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Create a custom colored marker with count label
function createMarkerIcon(count, type, isDark) {
  // Use softer, muted tones for dark mode so markers don't glare
  const bgColor = type === 'solo'
    ? (isDark ? '#2c5a9e' : '#3a7bd5')
    : (isDark ? '#1a8a6e' : '#00b894')
  const borderColor = type === 'solo'
    ? (isDark ? '#1e4278' : '#1e5bb0')
    : (isDark ? '#126b55' : '#009b7d')
  const innerFill = isDark ? '#1a1d27' : 'white'
  const innerOpacity = isDark ? '0.92' : '0.95'
  const textColor = isDark
    ? (type === 'solo' ? '#7ab5f5' : '#5ae8c5')
    : bgColor
  const badgeBg = isDark
    ? (type === 'solo' ? '#1c2a42' : '#162d25')
    : (type === 'solo' ? '#e8f0fe' : '#e6faf5')
  const iconStroke = isDark
    ? (type === 'solo' ? '#7ab5f5' : '#5ae8c5')
    : bgColor

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="42" height="52" viewBox="0 0 42 52">
          <path d="M21 0 C9.4 0 0 9.4 0 21 C0 36.75 21 52 21 52 C21 52 42 36.75 42 21 C42 9.4 32.6 0 21 0 Z" 
                fill="${bgColor}" stroke="${borderColor}" stroke-width="2"/>
          <circle cx="21" cy="19" r="13" fill="${innerFill}" opacity="${innerOpacity}"/>
          <text x="21" y="23" text-anchor="middle" font-size="14" font-weight="700" fill="${textColor}" font-family="Inter, sans-serif">${count}</text>
        </svg>
        <div style="
          position: absolute;
          top: -6px;
          right: -8px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${badgeBg};
          border: 2px solid ${bgColor};
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          ${type === 'solo'
            ? '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="' + iconStroke + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
            : '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="' + iconStroke + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
          }
        </div>
      </div>
    `,
    iconSize: [46, 56],
    iconAnchor: [23, 52],
    tooltipAnchor: [0, -52],
  })
}

const LIGHT_TILE = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const DARK_TILE = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'

function CampusMap({ buildings, getFreeSpotsForBuilding }) {
  const navigate = useNavigate()
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const center = [43.6629, -79.3957]

  return (
    <div className="map-container">
      <MapContainer
        center={center}
        zoom={15}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '440px', borderRadius: '16px' }}
        key={theme}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
          url={isDark ? DARK_TILE : LIGHT_TILE}
        />
        {buildings.map((building) => {
          const { soloFree, groupFree } = getFreeSpotsForBuilding(building)

          return (
            <Fragment key={building.id}>
              {/* Solo marker (slightly offset left) */}
              {soloFree > 0 && (
                <Marker
                  position={[building.lat, building.lng - 0.0008]}
                  icon={createMarkerIcon(soloFree, 'solo', isDark)}
                  eventHandlers={{
                    click: () => navigate(`/building/${building.id}`)
                  }}
                >
                  <Tooltip direction="top" offset={[0, 0]}>
                    <strong>{building.name}</strong>
                    <br />
                    Solo: {soloFree} free spots
                  </Tooltip>
                </Marker>
              )}

              {/* Group marker (slightly offset right) */}
              {groupFree > 0 && (
                <Marker
                  position={[building.lat, building.lng + 0.0008]}
                  icon={createMarkerIcon(groupFree, 'group', isDark)}
                  eventHandlers={{
                    click: () => navigate(`/building/${building.id}`)
                  }}
                >
                  <Tooltip direction="top" offset={[0, 0]}>
                    <strong>{building.name}</strong>
                    <br />
                    Group: {groupFree} free spots
                  </Tooltip>
                </Marker>
              )}
            </Fragment>
          )
        })}
      </MapContainer>
    </div>
  )
}

export default CampusMap
