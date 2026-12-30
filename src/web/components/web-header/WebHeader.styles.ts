import {
  StyleSheet,
} from 'react-native';

const styles =
  StyleSheet.create({
    header: {
      width:
        '100%',

      borderBottomWidth:
        1,
    },

    inner: {
      width:
        '100%',

      maxWidth:
        1180,

      alignSelf:
        'center',

      paddingHorizontal:
        20,

      paddingVertical:
        18,

      flexDirection:
        'row',

      alignItems:
        'center',
    },

    logo: {
      width: 130,
      height: 72,
      marginRight: 16,
      flexShrink: 0,
    },

    copy: {
      flex:
        1,
    },

    title: {
      letterSpacing: -0.45,
      fontSize:
        28,

      fontWeight:
        '900',
    },

    subtitle: {
      fontSize:
        15,

      marginTop:
        3,
    },

    actions: {
      flexDirection: 'row',
      alignItems: 'center',
      flexShrink: 0,
      marginLeft: 'auto',
    },

    rewardsButton: {
      minHeight:
        44,

      paddingHorizontal:
        15,

      borderRadius:
        16,

      alignItems:
        'center',

      justifyContent:
        'center',

      borderWidth:
        1,

      marginLeft:
        8,
    },

    rewardsButtonText: {
      fontSize:
        13,

      fontWeight:
        '900',
    },

    accountButton: {
      minHeight:
        44,

      paddingHorizontal:
        15,

      borderRadius:
        16,

      alignItems:
        'center',

      justifyContent:
        'center',

      marginLeft:
        8,
    },

    accountButtonText: {
      fontSize:
        13,

      fontWeight:
        '900',
    },

    mobileButton: {
      minHeight: 44,
      paddingHorizontal: 10,
      borderRadius: 16,
    },

    mobileButtonText: {
      fontSize: 11,
    },
  });

export default styles;