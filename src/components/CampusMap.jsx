import { Fragment } from 'react'
import { MapContainer, TileLayer, Marker, Tooltip } from 'react-leaflet'
import L from 'leaflet'
import { useNavigate } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Create a custom colored marker with "X free" label (G2 Finding 1: clearer labels)
function createMarkerIcon(count, type) {
  const bgColor = type === 'solo' ? '#3a7bd5' : type === 'group' ? '#00b894' : '#e67e22'
  const borderColor = type === 'solo' ? '#1e5bb0' : type === 'group' ? '#009b7d' : '#c0651a'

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
          <circle cx="21" cy="19" r="13" fill="white" opacity="0.95"/>
          <text x="21" y="23" text-anchor="middle" font-size="14" font-weight="700" fill="${bgColor}" font-family="Inter, sans-serif">${count}</text>
        </svg>
        <div style="
          position: absolute;
          top: -6px;
          right: -8px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${type === 'solo' ? '#e8f0fe' : type === 'group' ? '#e6faf5' : '#fef3e2'};
          border: 2px solid ${bgColor};
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          ${type === 'solo'
            ? '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="' + bgColor + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
            : type === 'group'
              ? '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="' + bgColor + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
              : '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="' + bgColor + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>'
          }
        </div>
      </div>
    `,
    iconSize: [46, 56],
    iconAnchor: [23, 52],
    tooltipAnchor: [0, -52],
  })
}

// Create a simple café marker
function createCafeIcon() {
  const bgColor = '#e67e22'
  const borderColor = '#c0651a'

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="32" height="40" viewBox="0 0 32 40">
          <path d="M16 0 C7.16 0 0 7.16 0 16 C0 28 16 40 16 40 C16 40 32 28 32 16 C32 7.16 24.84 0 16 0 Z" 
                fill="${bgColor}" stroke="${borderColor}" stroke-width="1.5"/>
          <circle cx="16" cy="15" r="9" fill="white" opacity="0.95"/>
          <g transform="translate(10, 9)" stroke="${bgColor}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 5h.7a2.8 2.8 0 0 1 0 5.6H10"/>
            <path d="M1.4 5h8.4v6.3a2.8 2.8 0 0 1-2.8 2.8H4.2A2.8 2.8 0 0 1 1.4 11.3V5z"/>
          </g>
        </svg>
      </div>
    `,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    tooltipAnchor: [0, -40],
  })
}

function CampusMap({ buildings, getFreeSpotsForBuilding, nearbyCafes }) {
  const navigate = useNavigate()
  const center = [43.6629, -79.3957]

  return (
    <div className="map-container">
      <MapContainer
        center={center}
        zoom={15}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '440px', borderRadius: '16px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {buildings.map((building) => {
          const { soloFree, groupFree } = getFreeSpotsForBuilding(building)

          return (
            <Fragment key={building.id}>
              {/* Solo marker (slightly offset left) */}
              {soloFree > 0 && (
                <Marker
                  position={[building.lat, building.lng - 0.0008]}
                  icon={createMarkerIcon(soloFree, 'solo')}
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
                  icon={createMarkerIcon(groupFree, 'group')}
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

        {/* Nearby Café markers (G1 R4, Req 5) */}
        {nearbyCafes && nearbyCafes.map((cafe) => (
          <Marker
            key={cafe.id}
            position={[cafe.lat, cafe.lng]}
            icon={createCafeIcon()}
          >
            <Tooltip direction="top" offset={[0, 0]}>
              <strong>{cafe.name}</strong>
              <br />
              {cafe.address}
              <br />
              <em style={{ fontSize: '0.8em', color: '#666' }}>{cafe.hours}</em>
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default CampusMap
