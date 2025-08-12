
import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { AgendaList, CalendarProvider, ExpandableCalendar } from 'react-native-calendars';


const agendaItems = [
  {
    title: '2024-08-05',
    data: [
      {
        hour: '8:00',
        duration: '30m',
        title: 'תרגיל בוקר ויוגה',
        summary: 'התחלת היום עם פעילות גופנית ומדיטציה קצרה לשמירה על בריאות הגוף והנפש. מומלץ להתכונן מראש עם מזרן יוגה ובגדים נוחים.',
      },
    ],
  },
  {
    title: '2024-08-06',
    data: [
      {
        hour: '8:30',
        duration: '1h',
        title: 'ריצה בפארק',
        summary: 'פעילות גופנית בחוץ לשמירה על כושר וריענון המחשבות. מסלול: פארק העיר, 5 ק"מ. להביא בקבוק מים ואוזניות למוזיקה מעוררת מוטיבציה.',
      },
      {
        hour: '10:30',
        duration: '2h 30m',
        title: 'סדנת פיתוח מתקדמת',
        summary: 'למידה מעמיקה של טכנולוגיות חדשות בתחום הפיתוח. היום נתמקד ב-React Native, ביצועים, ואופטימיזציה. כולל תרגול מעשי ובניית פרויקט קטן יחד.',
      },
      {
        hour: '13:30',
        duration: '1h',
        title: 'ארוחת צהריים עם המשקיעים',
        summary: 'פגישה חשובה עם המשקיעים הפוטנציאליים החדשים. מקום: מסעדת השף במרכז העיר. להכין מצגת קצרה על המוצר וההישגים האחרונים.',
      },
    ],
  },
  {
    title: '2024-08-07',
    data: [
      {
        hour: '9:00',
        duration: '30m',
        title: 'מדיטציה ותכנון היום',
        summary: 'התחלת היום עם מדיטציה של 10 דקות ותכנון מפורט של המשימות והיעדים ליום. כתיבת רשימת משימות ועדיפויות.',
      },
      {
        hour: '10:00',
        duration: '2h',
        title: 'פגישת תכנון אסטרטגי',
        summary: 'תכנון המשימות והפרויקטים לשבוע הבא ולחודש הבא. דיון על משאבים, לוחות זמנים, וחלוקת אחריות. כל חבר צוות יקבל משימות ברורות ומועדים.',
      },
      {
        hour: '16:00',
        duration: '1h',
        title: 'בדיקות איכות מקיפות',
        summary: 'ביצוע בדיקות איכות מקיפות למוצר לפני השקת הגרסה החדשה. כולל בדיקות ביצועים, אבטחה, וחוויית משתמש על מכשירים שונים.',
      },
    ],
  },
  {
    title: '2024-08-08',
    data: [
      {
        hour: '8:00',
        duration: '1h',
        title: 'התנדבות בקהילה',
        summary: 'עזרה בבית ספר מקומי בהוראת תכנות לילדים. פעילות משמעותית שמחזירה לקהילה ומעשירה את הנסיון החינוכי שלנו.',
      },
      {
        hour: '10:00',
        duration: '3h',
        title: 'האקתון פנימי',
        summary: 'אירוע פיתוח יצירתי בו כל הצוות יחולק לקבוצות קטנות ויפתח רעיונות חדשים למוצר. בסוף היום נציג את הפתרונות ונבחר את הרעיון הטוב ביותר.',
      },
      {
        hour: '14:00',
        duration: '1h',
        title: 'צילום לקמפיין שיווקי',
        summary: 'צילום מקצועי של הצוות והמשרד לצרכי השיווק והאתר החדש. חשוב להתכונן עם לבוש מקצועי ולחשוב על המסרים שרוצים להעביר.',
      },
    ],
  },
  {
    title: '2024-08-09',
    data: [
      {
        hour: '9:30',
        duration: '2h',
        title: 'כנס מפתחים בינלאומי',
        summary: 'השתתפות בכנס מפתחים מוביל עם הרצאות על הטכנולוגיות החדישות ביותר. נושאים: בינה מלאכותית, blockchain, וטכנולוגיות ענן מתקדמות.',
      },
      {
        hour: '12:00',
        duration: '1h 30m',
        title: 'רטרוספקטיבה צוותית',
        summary: 'סקירה של השבוע והחודש שעבר - מה הלך טוב, מה אפשר לשפר, איך נוכל לעבוד טוב יותר יחד. זמן לכל חבר צוות להביע את דעתו.',
      },
      {
        hour: '15:00',
        duration: '1h',
        title: 'הכנת דמואים למכירות',
        summary: 'בניית מצגות ודמואים ללקוחות פוטנציאליים. כל דמו יהיה מותאם לצרכים הספציפיים של הלקוח ויציג את החוזקות העיקריות של המוצר.',
      },
      {
        hour: '17:00',
        duration: '45m',
        title: 'תכנון חופשה קבוצתית',
        summary: 'תכנון טיול/חופשה משותפת לכל הצוות כדי לחזק את הקשרים ולחגוג את ההישגים. דיון על יעדים, תאריכים, ותקציב.',
      },
    ],
  },
];

const AgendaItem = ({ item }: { item: any }) => {
  return (
    <View style={styles.agendaItem}>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{item.hour}</Text>
        <Text style={styles.durationText}>{item.duration}</Text>
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.titleText}>{item.title}</Text>
        <Text style={styles.summaryText}>{item.summary}</Text>
      </View>
    </View>
  );
};

//Main component
export default function HomeScreen() {
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);

  // Function to jump to a date in a list
  const onDayPress = (day: any) => {
    setSelectedDate(day.dateString);
  };

  //Filter data by selected date
  const getFilteredItems = () => {
    const selectedIndex = agendaItems.findIndex(item => item.title === selectedDate);
    if (selectedIndex >= 0) {
      //Showing from the selected date onwards
      return agendaItems.slice(selectedIndex);
    }
    return agendaItems;
  };

  return (
    <View style={styles.container}>
      <CalendarProvider date={selectedDate}>
        <ExpandableCalendar
          firstDay={1}
          onDayPress={onDayPress}
          markedDates={{
            '2024-08-05': { marked: true, dotColor: '#50cebb' },
            '2024-08-06': { marked: true, dotColor: '#50cebb' },
            '2024-08-07': { marked: true, dotColor: '#50cebb' },
            '2024-08-08': { marked: true, dotColor: '#50cebb' },
            '2024-08-09': { marked: true, dotColor: '#50cebb' },
            [selectedDate]: { selected: true, selectedColor: '#50cebb' },
          }}
        />
        <AgendaList
          sections={getFilteredItems()}
          renderItem={({ item }) => <AgendaItem item={item} />}
          sectionStyle={styles.section}
          dayFormat={'yyyy-MM-dd'}
        />
      </CalendarProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  section: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  agendaItem: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  timeContainer: {
    marginRight: 16,
    alignItems: 'center',
    minWidth: 60,
  },
  timeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  durationText: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  contentContainer: {
    flex: 1,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  summaryText: {
    fontSize: 15,
    color: '#666666',
    lineHeight: 22,
  },
});