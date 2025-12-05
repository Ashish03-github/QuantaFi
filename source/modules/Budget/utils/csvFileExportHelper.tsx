// import {Platform} from 'react-native';
// import RNFS from 'react-native-fs';
// import Share from 'react-native-share';

// const headers = [
//   {label: 'Date', key: 'date'},
//   {label: 'Category', key: 'category'},
//   {label: 'Change Type', key: 'type'},
//   {label: 'Old Amount', key: 'oldBudget'},
//   {label: 'New Amount', key: 'newBudget'},
//   {label: 'Net Change', key: 'netChange'},
//   {label: 'Reason for Update', key: 'reason'},
// ];

// const escapeCSVValue = (v: any) => `"${String(v ?? '').replace(/"/g, '""')}"`;

// const formatDate = (isoString: string) => {
//   if (!isoString) return '';
//   const date = new Date(isoString);
//   return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
// };

// const mapHistoryData = (history: any[]) =>
//   history.map(item => {
//     // Derive change type from netChange
//     const netChange = item.netChange ?? 0;
//     const changeType =
//       netChange > 0 ? 'Increase' : netChange < 0 ? 'Decrease' : 'No Change';

//     return {
//       date: formatDate(item.date),
//       category: item.category ?? '',
//       type: changeType,
//       oldBudget: item.oldBudget ?? '',
//       newBudget: item.newBudget ?? '',
//       netChange: item.netChange ?? '',
//       reason: item.reason ?? '',
//     };
//   });

// const convertToCSV = (headers: any[], data: any[]) => {
//   const headerRow = headers.map(h => escapeCSVValue(h.label)).join(',') + '\n';

//   const rows = data
//     .map(row => headers.map(h => escapeCSVValue(row[h.key])).join(','))
//     .join('\n');

//   return `\uFEFF${headerRow}${rows}`;
// };

// export const exportCSV = async (history: any[] = []) => {
//   try {
//     if (!history || history.length === 0) {
//       throw new Error('No budget history data available to export');
//     }

//     const formattedData = mapHistoryData(history);
//     const csvData = convertToCSV(headers, formattedData);

//     const fileName = `QuantaFi_Budget_History_${Date.now()}.csv`;
//     const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

//     // Write file to device storage
//     await RNFS.writeFile(filePath, csvData, 'utf8');

//     // Verify file exists
//     const fileExists = await RNFS.exists(filePath);
//     if (!fileExists) {
//       throw new Error('Failed to create CSV file');
//     }

//     const fileUrl = `file://${filePath}`;

//     if (!fileUrl || !fileUrl.startsWith('file://')) {
//       throw new Error('Invalid file URL format');
//     }

//     // Open native share sheet
//     const shareOptions: any = {
//       url: fileUrl,
//       type: 'text/csv',
//       failOnCancel: false,
//       title: 'Export Budget History',
//       filename: fileName,
//     };

//     // Add type for iOS
//     if (Platform.OS === 'ios') {
//       shareOptions.type = 'text/csv';
//     }
//     // console.log('Share Options:', shareOptions);

//     // await Share.open(shareOptions);

//     Share.open(shareOptions)
//       .then(res => {
//         console.log(res);
//       })
//       .catch(err => {
//         err && console.log(err);
//       });

//     // console.log('CSV exported successfully:', filePath);
//     return {success: true, filePath};
//   } catch (err: any) {
//     console.error('CSV Export Error:', err);
//     throw new Error(err?.message || 'Failed to export CSV file');
//   }
// };

// ================================
import {Platform, PermissionsAndroid} from 'react-native';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';

const headers = [
  {label: 'Date', key: 'date'},
  {label: 'Category', key: 'category'},
  {label: 'Change Type', key: 'type'},
  {label: 'Old Amount', key: 'oldBudget'},
  {label: 'New Amount', key: 'newBudget'},
  {label: 'Net Change', key: 'netChange'},
  {label: 'Reason for Update', key: 'reason'},
];

const escapeCSVValue = (v: any) => `"${String(v ?? '').replace(/"/g, '""')}"`;

const formatDate = (isoString: string) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
};

const mapHistoryData = (history: any[]) =>
  history.map(item => {
    const netChange = item.netChange ?? 0;
    const changeType =
      netChange > 0 ? 'Increase' : netChange < 0 ? 'Decrease' : 'No Change';

    return {
      date: formatDate(item.date),
      category: item.category ?? '',
      type: changeType,
      oldBudget: item.oldBudget ?? '',
      newBudget: item.newBudget ?? '',
      netChange,
      reason: item.reason ?? '',
    };
  });

const convertToCSV = (headers: any[], data: any[]) => {
  const headerRow = headers.map(h => escapeCSVValue(h.label)).join(',') + '\n';
  const rows = data
    .map(row => headers.map(h => escapeCSVValue(row[h.key])).join(','))
    .join('\n');
  return `\uFEFF${headerRow}${rows}`;
};

export const exportCSV = async (history: any[] = []) => {
  try {
    if (!history?.length) {
      throw new Error('No data available');
    }

    if (Platform.OS === 'android') {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
    }

    const formattedData = mapHistoryData(history);
    const csvData = convertToCSV(headers, formattedData);

    const fileName = `QuantaFi_Budget_History_${Date.now()}.csv`;

    const dirPath =
      Platform.OS === 'android'
        ? RNFS.DownloadDirectoryPath // public access Android
        : RNFS.DocumentDirectoryPath; // secure iOS

    const filePath = `${dirPath}/${fileName}`;

    await RNFS.writeFile(filePath, csvData, 'utf8');

    const fileExists = await RNFS.exists(filePath);
    if (!fileExists) {
      throw new Error('Failed to create CSV');
    }

    const shareOptions: any = {
      url: `file://${filePath}`,
      type: 'text/csv',
      failOnCancel: false,
      title: 'Export Budget History',
      filename: fileName,
      saveToFiles: false, // iOS save option
    };

    // console.log('Share Options:', shareOptions);

    await Share.open(shareOptions);

    return {success: true, filePath};
  } catch (err: any) {
    console.log('CSV Export Error:', err);
    throw new Error(err?.message || 'CSV export failed');
  }
};
