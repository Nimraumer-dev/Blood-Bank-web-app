const maskCnic = (cnic) => {
  if (!cnic || cnic.length < 5) return cnic
  return cnic.slice(0, 5) + '-XXXXX-' + cnic.slice(-1)
}

export default maskCnic
