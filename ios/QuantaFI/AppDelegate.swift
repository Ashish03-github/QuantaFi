import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import Firebase


@main
class AppDelegate: RCTAppDelegate {
  override func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey : Any]? = nil) -> Bool {
    self.moduleName = "QuantaFI"
    self.dependencyProvider = RCTAppDependencyProvider()
    self.initialProps = [:]
    
    FirebaseApp.configure()
    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }

  UILabel.appearance().adjustsFontForContentSizeCategory = false
  UITextView.appearance().adjustsFontForContentSizeCategory = false
  UITextField.appearance().adjustsFontForContentSizeCategory = false
  UIButton.appearance().titleLabel?.adjustsFontForContentSizeCategory = false

  override func sourceURL(for bridge: RCTBridge) -> URL? {
    return self.bundleURL()
  }

  override func bundleURL() -> URL? {
    #if DEBUG
      return RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
    #else
      return Bundle.main.url(forResource: "main", withExtension: "jsbundle")
    #endif
  }
} 
