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

// Create a custom colored marker with a number badge
function createMarkerIcon(count, type) {
  const bgColor = type === 'solo' ? '#3a7bd5' : '#00b894'
  const borderColor = type === 'solo' ? '#1e5bb0' : '#009b7d'

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="36" height="46" viewBox="0 0 36 46">
          <path d="M18 0 C8.06 0 0 8.06 0 18 C0 31.5 18 46 18 46 C18 46 36 31.5 36 18 C36 8.06 27.94 0 18 0 Z" 
                fill="${bgColor}" stroke="${borderColor}" stroke-width="2"/>
          <circle cx="18" cy="17" r="11" fill="white" opacity="0.95"/>
          <text x="18" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="${bgColor}" font-family="Inter, sans-serif">${count}</text>
        </svg>
        <div style="
          position: absolute;
          top: -6px;
          right: -8px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${type === 'solo' ? '#e8f0fe' : '#e6faf5'};
          border: 2px solid ${bgColor};
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <span style="font-size: 9px;">${type === 'solo' ? '👤' : '👥'}</span>
        </div>
      </div>
    `,
    iconSize: [40, 50],
    iconAnchor: [20, 46],
    tooltipAnchor: [0, -46],
  })
}

function CampusMap({ buildings, getFreeSpotsForBuilding }) {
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
      </MapContainer>
    </div>
  )
}

export default CampusMap
