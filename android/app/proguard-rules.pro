# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:
-keep class com.google.android.gms.** { *; }
-dontwarn com.google.android.gms.**

# Google Mobile Ads (AdMob) ProGuard rules
-keep class com.google.android.gms.ads.** { *; }
-keep class com.google.ads.** { *; }
-dontwarn com.google.android.gms.ads.**

# Keep react-native-google-mobile-ads classes
-keep class io.invertase.firebase.** { *; }
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.uimanager.** { *; }

# Keep native ad classes
-keep class com.google.android.gms.ads.nativead.** { *; }
-keep class com.google.android.gms.ads.formats.** { *; }

# Keep banner ad classes
-keep class com.google.android.gms.ads.banner.** { *; }
-keep class com.google.android.gms.ads.interstitial.** { *; }
-keep class com.google.android.gms.ads.rewarded.** { *; }

# Keep react-native-google-mobile-ads native module classes
-keep class com.reactnativegooglemobileads.** { *; }
-dontwarn com.reactnativegooglemobileads.**

# Keep all native ad view classes
-keep class * extends com.google.android.gms.ads.BaseAdView { *; }
-keep class * extends com.google.android.gms.ads.formats.NativeAdView { *; }

# Preserve line numbers for better crash reports
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile