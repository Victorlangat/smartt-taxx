/**
 * Safe rendering utilities to prevent 'Objects are not valid as React child' errors
 * Always use these when rendering vehicle/CRSP data
 */

export const safeRenderVehicle = (vehicle) => {
  if (!vehicle || typeof vehicle !== 'object') return 'No vehicle data';
  
  // Extract common fields safely
  const make = vehicle.make || vehicle.vehicle?.make || 'Unknown';
  const model = vehicle.model || vehicle.vehicle?.model || 'Model';
  const year = vehicle.year || vehicle.vehicle?.year || 'N/A';
  
  return `${make} ${model} (${year})`;
};

export const safeRenderCrsp = (crsp) => {
  if (!crsp || typeof crsp !== 'object') return 'No CRSP data';
  
  const retail = crsp.retailPrice || crsp.crsp?.retailPrice || 0;
  const month = crsp.month || 'N/A';
  
  return `KES ${Number(retail).toLocaleString()} (${month})`;
};

export const safeVehicleProps = (vehicle) => {
  if (!vehicle || typeof vehicle !== 'object') return {};
  
  return {
    make: vehicle.make || vehicle.vehicle?.make || '',
    model: vehicle.model || vehicle.vehicle?.model || '',
    year: vehicle.year || vehicle.vehicle?.year || '',
    engineCC: vehicle.engineCC || vehicle.vehicle?.engineCC || '',
    fuelType: vehicle.fuelType || vehicle.vehicle?.fuelType || '',
    transmission: vehicle.transmission || vehicle.vehicle?.transmission || '',
    bodyType: vehicle.bodyType || vehicle.vehicle?.bodyType || '',
    matchScore: Number(vehicle.matchScore || 0),
    crspRetail: Number(vehicle.crsp?.retailPrice || 0)
  };
};

export const isValidVehicleObject = (obj) => {
  return obj && typeof obj === 'object' && (obj.make || obj.model);
};

export const ERROR_BOUNDARY_FALLBACK = (error) => (
  <div style={{padding: '20px', background: '#fee', border: '1px solid #fcc', borderRadius: '8px', color: '#c33'}}>
    <h3>Render Error</h3>
    <p>{error.message}</p>
    <p><strong>Safe render tip:</strong> Use safeRenderVehicle() instead of rendering objects directly</p>
  </div>
);

