import ExcelJS from 'exceljs'

export async function generateContactsExcel(contacts: {
  firstName: string
  lastName: string
  email: string
  phone: string | null
  organization: string | null
  message: string
  eventInterest: string | null
  status: string
  notes: string | null
  createdAt: Date
}[]) {
  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'HER Circle'
  workbook.created = new Date()

  const sheet = workbook.addWorksheet('Contact Submissions', {
    pageSetup: { fitToPage: true, orientation: 'landscape' },
  })

  const headerStyle: Partial<ExcelJS.Style> = {
    font: { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 },
    fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4B1D95' } },
    alignment: { horizontal: 'center', vertical: 'middle', wrapText: true },
    border: {
      top: { style: 'thin', color: { argb: 'FFD4AF37' } },
      bottom: { style: 'thin', color: { argb: 'FFD4AF37' } },
      left: { style: 'thin', color: { argb: 'FFD4AF37' } },
      right: { style: 'thin', color: { argb: 'FFD4AF37' } },
    },
  }

  sheet.columns = [
    { header: 'First Name', key: 'firstName', width: 15 },
    { header: 'Last Name', key: 'lastName', width: 15 },
    { header: 'Email', key: 'email', width: 30 },
    { header: 'Phone', key: 'phone', width: 18 },
    { header: 'Organization', key: 'organization', width: 25 },
    { header: 'Message', key: 'message', width: 40 },
    { header: 'Events Interested In', key: 'eventInterest', width: 25 },
    { header: 'Status', key: 'status', width: 15 },
    { header: 'Notes', key: 'notes', width: 30 },
    { header: 'Date Submitted', key: 'createdAt', width: 20 },
  ]

  // Style headers
  sheet.getRow(1).eachCell(cell => {
    Object.assign(cell, headerStyle)
  })
  sheet.getRow(1).height = 30

  contacts.forEach((contact, i) => {
    const row = sheet.addRow({
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone ?? '',
      organization: contact.organization ?? '',
      message: contact.message,
      eventInterest: contact.eventInterest ?? '',
      status: contact.status,
      notes: contact.notes ?? '',
      createdAt: new Date(contact.createdAt),
    })

    const isEven = i % 2 === 0
    row.eachCell(cell => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: isEven ? 'FFF9F5FF' : 'FFFFFFFF' },
      }
      cell.border = {
        top: { style: 'hair', color: { argb: 'FFE5E7EB' } },
        bottom: { style: 'hair', color: { argb: 'FFE5E7EB' } },
        left: { style: 'hair', color: { argb: 'FFE5E7EB' } },
        right: { style: 'hair', color: { argb: 'FFE5E7EB' } },
      }
      cell.alignment = { vertical: 'middle', wrapText: true }
    })

    // Format date cell
    const dateCell = row.getCell('createdAt')
    dateCell.numFmt = 'mmm d, yyyy h:mm AM/PM'
    row.height = 20
  })

  // Auto filter
  sheet.autoFilter = { from: 'A1', to: `J${contacts.length + 1}` }

  // Freeze header row
  sheet.views = [{ state: 'frozen', ySplit: 1 }]

  return workbook
}

export async function generateRegistrationsExcel(registrations: {
  firstName: string
  lastName: string
  email: string
  phone: string | null
  organization: string | null
  notes: string | null
  status: string
  createdAt: Date
  event: { title: string }
}[]) {
  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'HER Circle'
  workbook.created = new Date()

  const sheet = workbook.addWorksheet('Event Registrations')

  const headerStyle: Partial<ExcelJS.Style> = {
    font: { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 },
    fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4B1D95' } },
    alignment: { horizontal: 'center', vertical: 'middle' },
  }

  sheet.columns = [
    { header: 'First Name', key: 'firstName', width: 15 },
    { header: 'Last Name', key: 'lastName', width: 15 },
    { header: 'Email', key: 'email', width: 30 },
    { header: 'Phone', key: 'phone', width: 18 },
    { header: 'Organization', key: 'organization', width: 25 },
    { header: 'Event Name', key: 'eventTitle', width: 35 },
    { header: 'Registration Date', key: 'createdAt', width: 22 },
    { header: 'Attendance Status', key: 'status', width: 18 },
    { header: 'Notes', key: 'notes', width: 30 },
  ]

  sheet.getRow(1).eachCell(cell => {
    Object.assign(cell, headerStyle)
  })
  sheet.getRow(1).height = 28

  registrations.forEach((reg, i) => {
    const row = sheet.addRow({
      firstName: reg.firstName,
      lastName: reg.lastName,
      email: reg.email,
      phone: reg.phone ?? '',
      organization: reg.organization ?? '',
      eventTitle: reg.event.title,
      createdAt: new Date(reg.createdAt),
      status: reg.status,
      notes: reg.notes ?? '',
    })

    const isEven = i % 2 === 0
    row.eachCell(cell => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: isEven ? 'FFF9F5FF' : 'FFFFFFFF' },
      }
      cell.alignment = { vertical: 'middle' }
    })

    const dateCell = row.getCell('createdAt')
    dateCell.numFmt = 'mmm d, yyyy h:mm AM/PM'
    row.height = 20
  })

  sheet.autoFilter = { from: 'A1', to: `I${registrations.length + 1}` }
  sheet.views = [{ state: 'frozen', ySplit: 1 }]

  return workbook
}
