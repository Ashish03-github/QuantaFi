const fs = require('fs');
const path = require('path');

describe('Universal QA System - Auto-Project Detection', () => {
  let allComponents = [];
  let qaReport = {
    projectName: '',
    summary: {},
    componentReports: [],
    overallBugs: [],
    allTests: [],
    testsByCategory: {},
    componentsByPriority: {
      HIGH: [],
      MEDIUM: [],
      LOW: [],
      GOOD_TO_HAVE: []
    },
    developerAssessment: {},
    deploymentStatus: 'UNKNOWN',
    htmlReport: ''
  };

  // Increase timeout for email operations
  jest.setTimeout(30000);

  beforeAll(() => {
    // Auto-detect project name from package.json or folder structure
    qaReport.projectName = detectProjectName();
    
    // Discover all React components in the project
    allComponents = discoverAllComponents();
    console.log(`🔍 Discovered ${allComponents.length} components in ${qaReport.projectName}`);
  });

  afterAll(async () => {
    // Generate master dashboard report
    generateMasterReport();
    
    // Send email reports (detailed + management) - COMMENTED OUT
    // try {
    //   await Promise.race([
    //     sendAllReports(),
    //     new Promise((_, reject) => 
    //       setTimeout(() => reject(new Error('Email timeout after 15 seconds')), 15000)
    //     )
    //   ]);
    // } catch (error) {
    //   console.log(`\n⚠️  Email sending timed out or failed: ${error.message}`);
    //   console.log('📄 HTML report still generated successfully for manual use');
    // }
    
    console.log('\n📧 Email sending has been disabled - reports generated locally only');
  });

  // Auto-detect project name
  const detectProjectName = () => {
    try {
      // Try to read package.json first
      const packageJsonPath = path.join(process.cwd(), 'package.json');
      if (fs.existsSync(packageJsonPath)) {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        if (packageJson.name) {
          return packageJson.name.replace(/[@/]/g, '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        }
      }
      
      // Fallback to directory name
      const currentDir = path.basename(process.cwd());
      return currentDir.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    } catch (error) {
      return 'Unknown Project';
    }
  };

  // Component discovery function
  const discoverAllComponents = () => {
    const components = [];
    const srcPath = path.join(process.cwd(), 'src');
    
    // If no src folder, try current directory
    const searchPath = fs.existsSync(srcPath) ? srcPath : process.cwd();
    
    function findComponents(dir, relativePath = '') {
      try {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
          const fullPath = path.join(dir, item);
          const itemRelativePath = path.join(relativePath, item);
          
          // Skip test files, node_modules, build directories
          if (item.includes('.test.') || item.includes('.spec.') || 
              item.includes('__tests__') || item === 'node_modules' || 
              item === 'build' || item === 'dist' || item.startsWith('.')) {
            continue;
          }
          
          if (fs.statSync(fullPath).isDirectory()) {
            findComponents(fullPath, itemRelativePath);
          } else if (item.endsWith('.js') || item.endsWith('.jsx') || item.endsWith('.ts') || item.endsWith('.tsx')) {
            try {
              const content = fs.readFileSync(fullPath, 'utf8');
              if (isReactComponent(content)) {
                const componentName = extractComponentName(content, item);
                
                components.push({
                  name: componentName,
                  path: fullPath,
                  relativePath: itemRelativePath,
                  content: content,
                  type: determineComponentType(content, itemRelativePath),
                  actualFileName: item,
                  folderPath: path.dirname(itemRelativePath)
                });
              }
            } catch (error) {
              // Skip files that can't be read
            }
          }
        }
      } catch (error) {
        // Skip directories that can't be read
      }
    }
    
    findComponents(searchPath);
    return components;
  };

  const extractComponentName = (content, filename) => {
    const exportMatches = [
      /export\s+default\s+function\s+(\w+)/,
      /export\s+default\s+(\w+)/,
      /export\s+const\s+(\w+)\s*=/,
      /function\s+(\w+)\s*\(/,
      /const\s+(\w+)\s*=\s*\(/
    ];

    for (const regex of exportMatches) {
      const match = content.match(regex);
      if (match && match[1] && match[1] !== 'undefined') {
        return match[1];
      }
    }

    return filename.replace(/\.(js|jsx|ts|tsx)$/, '');
  };

  const isReactComponent = (content) => {
    return (
      (content.includes('import React') || content.includes('from "react"') || content.includes('from \'react\'')) ||
      (content.includes('JSX.Element') || content.includes('React.FC') || content.includes('FunctionComponent'))
    ) && (
      content.includes('export default') || content.includes('export const') || content.includes('export function')
    ) && (
      content.includes('return') || content.includes('createElement') || content.includes('<')
    );
  };

  const determineComponentType = (content, path) => {
    if (path.includes('screen') || path.includes('Screen') || path.includes('page') || path.includes('Page')) {
      return 'SCREEN';
    } else if (path.includes('component') || path.includes('Component')) {
      return 'COMPONENT';
    } else if (path.includes('modal') || path.includes('Modal')) {
      return 'MODAL';
    } else if (path.includes('form') || path.includes('Form')) {
      return 'FORM';
    } else if (content.includes('useState') || content.includes('useEffect')) {
      return 'INTERACTIVE';
    } else {
      return 'BASIC';
    }
  };

  // Universal quality analysis
  const analyzeComponentQuality = (component) => {
    const bugs = [];
    const componentTests = [];
    const metrics = {
      complexity: 85,
      maintainability: 85,
      security: 100,
      performance: 100,
      codeSmells: 85,
      testability: 80
    };

    // Test 1: Infinite Loop Detection
    if (component.content.includes('useEffect') && 
        component.content.includes('set') && 
        component.content.includes('{ ...')) {
      bugs.push({
        severity: 'CRITICAL',
        title: 'Potential Infinite Re-render Loop',
        location: `${component.name}.${component.actualFileName.split('.').pop()}`,
        description: 'Component may have infinite re-render patterns in useEffect',
        impact: 'CRITICAL - Browser freeze, application crash',
        fix: 'Use callback form for state setters: setState(prev => ({ ...prev, ... }))',
        component: component.name
      });
      componentTests.push({ 
        name: 'Infinite Loop Detection', 
        status: 'FAIL', 
        component: component.name,
        category: 'Critical Bug Detection',
        reason: 'Found potential infinite loop pattern',
        severity: 'CRITICAL'
      });
      metrics.complexity -= 30;
    } else {
      componentTests.push({ 
        name: 'Infinite Loop Detection', 
        status: 'PASS', 
        component: component.name,
        category: 'Critical Bug Detection'
      });
    }

    // Test 2: Security Analysis
    if (component.content.includes('dangerouslySetInnerHTML') || component.content.includes('innerHTML')) {
      bugs.push({
        severity: 'HIGH',
        title: 'XSS Vulnerability Risk',
        location: `${component.name}.${component.actualFileName.split('.').pop()}`,
        description: 'Component uses dangerous HTML injection patterns',
        impact: 'HIGH - Cross-site scripting attacks',
        fix: 'Remove dangerouslySetInnerHTML and use safe React patterns',
        component: component.name
      });
      componentTests.push({ 
        name: 'XSS Vulnerability Check', 
        status: 'FAIL', 
        component: component.name,
        category: 'Security Analysis',
        reason: 'Found dangerous HTML injection patterns',
        severity: 'HIGH'
      });
      metrics.security -= 40;
    } else {
      componentTests.push({ 
        name: 'XSS Vulnerability Check', 
        status: 'PASS', 
        component: component.name,
        category: 'Security Analysis'
      });
    }

    // Test 3: Performance Analysis
    if (component.content.includes('new Date()') && !component.content.includes('useMemo')) {
      bugs.push({
        severity: 'MEDIUM',
        title: 'Unnecessary Re-computations',
        location: `${component.name}.${component.actualFileName.split('.').pop()}`,
        description: 'Component performs expensive operations on every render',
        impact: 'MEDIUM - Performance degradation',
        fix: 'Move expensive computations outside render or use useMemo',
        component: component.name
      });
      componentTests.push({ 
        name: 'Performance Optimization', 
        status: 'FAIL', 
        component: component.name,
        category: 'Performance Analysis',
        reason: 'Found expensive operations in render',
        severity: 'MEDIUM'
      });
      metrics.performance -= 20;
    } else {
      componentTests.push({ 
        name: 'Performance Optimization', 
        status: 'PASS', 
        component: component.name,
        category: 'Performance Analysis'
      });
    }

    // Test 4: Component Complexity
    const lineCount = component.content.split('\n').length;
    const complexity = (component.content.match(/if|else|for|while|switch|case/g) || []).length;
    
    if (lineCount > 300 || complexity > 25) {
      bugs.push({
        severity: 'MEDIUM',
        title: 'Component Complexity Too High',
        location: `${component.name}.${component.actualFileName.split('.').pop()}`,
        description: `Component has ${lineCount} lines and ${complexity} decision points`,
        impact: 'MEDIUM - Difficult to maintain and test',
        fix: 'Break down into smaller, focused components',
        component: component.name
      });
      componentTests.push({ 
        name: 'Component Complexity Check', 
        status: 'FAIL', 
        component: component.name,
        category: 'Code Quality Analysis',
        reason: `${lineCount} lines, ${complexity} decision points (too high)`,
        severity: 'MEDIUM'
      });
      metrics.maintainability -= 20;
    } else {
      componentTests.push({ 
        name: 'Component Complexity Check', 
        status: 'PASS', 
        component: component.name,
        category: 'Code Quality Analysis'
      });
    }

    // Test 5: Accessibility Check
    const hasAccessibility = component.content.includes('aria-') || component.content.includes('role=');
    const hasInteractiveElements = component.content.includes('button') || component.content.includes('input') || component.content.includes('onClick');
    
    if (hasInteractiveElements && !hasAccessibility) {
      bugs.push({
        severity: 'MEDIUM',
        title: 'Accessibility Issues',
        location: `${component.name}.${component.actualFileName.split('.').pop()}`,
        description: 'Interactive elements missing accessibility attributes',
        impact: 'MEDIUM - Poor accessibility for users with disabilities',
        fix: 'Add aria-labels, roles, and proper semantic elements',
        component: component.name
      });
      componentTests.push({ 
        name: 'Accessibility Compliance', 
        status: 'FAIL', 
        component: component.name,
        category: 'Accessibility Analysis',
        reason: 'Interactive elements missing accessibility attributes',
        severity: 'MEDIUM'
      });
      metrics.testability -= 15;
    } else {
      componentTests.push({ 
        name: 'Accessibility Compliance', 
        status: 'PASS', 
        component: component.name,
        category: 'Accessibility Analysis'
      });
    }

    // Test 6: React Best Practices
    const hasModernReact = component.content.includes('import React') || component.content.includes('React.FC');
    const hasHooks = component.content.includes('useState') || component.content.includes('useEffect');
    
    if (hasHooks && !hasModernReact) {
      componentTests.push({ 
        name: 'React Best Practices', 
        status: 'FAIL', 
        component: component.name,
        category: 'Code Quality Analysis',
        reason: 'Missing proper React imports or modern patterns',
        severity: 'MEDIUM'
      });
      metrics.maintainability -= 10;
    } else {
      componentTests.push({ 
        name: 'React Best Practices', 
        status: 'PASS', 
        component: component.name,
        category: 'Code Quality Analysis'
      });
    }

    // Test 7: State Management
    const hasStateManagement = component.content.includes('useSelector') || component.content.includes('useDispatch') || 
                              component.content.includes('useContext') || component.content.includes('useState');
    
    if (hasStateManagement) {
      componentTests.push({ 
        name: 'State Management', 
        status: 'PASS', 
        component: component.name,
        category: 'State Management Analysis'
      });
    } else {
      componentTests.push({ 
        name: 'State Management', 
        status: 'FAIL', 
        component: component.name,
        category: 'State Management Analysis',
        reason: 'No clear state management pattern detected',
        severity: 'LOW'
      });
      metrics.maintainability -= 5;
    }

    // Test 8: Error Handling
    const hasErrorHandling = component.content.includes('try') || component.content.includes('catch') || 
                            component.content.includes('error') || component.content.includes('Error');
    const hasAsyncOperations = component.content.includes('async') || component.content.includes('await') || 
                              component.content.includes('fetch') || component.content.includes('axios');
    
    if (hasAsyncOperations && !hasErrorHandling) {
      componentTests.push({ 
        name: 'Error Handling', 
        status: 'FAIL', 
        component: component.name,
        category: 'Reliability Analysis',
        reason: 'Async operations without proper error handling',
        severity: 'MEDIUM'
      });
      metrics.maintainability -= 15;
    } else {
      componentTests.push({ 
        name: 'Error Handling', 
        status: 'PASS', 
        component: component.name,
        category: 'Reliability Analysis'
      });
    }

    // Calculate overall quality score
    const overallQuality = Math.round(
      (metrics.complexity + metrics.maintainability + metrics.security + 
       metrics.performance + metrics.codeSmells + metrics.testability) / 6
    );

    return {
      component: component.name,
      type: component.type,
      path: component.relativePath,
      folderPath: component.folderPath,
      bugs: bugs,
      tests: componentTests,
      metrics: { ...metrics, overall: overallQuality },
      lineCount: lineCount,
      complexity: complexity
    };
  };

  const categorizeComponentsByPriority = () => {
    qaReport.componentReports.forEach(report => {
      const criticalBugs = report.bugs.filter(b => b.severity === 'CRITICAL').length;
      const highBugs = report.bugs.filter(b => b.severity === 'HIGH').length;
      const mediumBugs = report.bugs.filter(b => b.severity === 'MEDIUM').length;
      const quality = report.metrics.overall;

      if (criticalBugs > 0 || quality < 60) {
        qaReport.componentsByPriority.HIGH.push(report);
      } else if (highBugs > 0 || quality < 75) {
        qaReport.componentsByPriority.MEDIUM.push(report);
      } else if (mediumBugs > 0 || quality < 85) {
        qaReport.componentsByPriority.LOW.push(report);
      } else {
        qaReport.componentsByPriority.GOOD_TO_HAVE.push(report);
      }
    });

    // Sort each priority group by quality score
    qaReport.componentsByPriority.HIGH.sort((a, b) => a.metrics.overall - b.metrics.overall);
    qaReport.componentsByPriority.MEDIUM.sort((a, b) => a.metrics.overall - b.metrics.overall);
    qaReport.componentsByPriority.LOW.sort((a, b) => a.metrics.overall - b.metrics.overall);
    qaReport.componentsByPriority.GOOD_TO_HAVE.sort((a, b) => b.metrics.overall - a.metrics.overall);
  };

  const assessDeveloper = (qualityScore, totalComponents, criticalBugs, testFailureRate) => {
    let grade, strengths, weaknesses, roleLevel;
    
    // Determine grade based on multiple factors
    if (qualityScore >= 90 && criticalBugs === 0 && testFailureRate <= 5) {
      grade = 'A+';
      roleLevel = 'Senior/Lead Level';
      strengths = ['Excellent code quality', 'Strong attention to detail', 'Follows best practices', 'No critical issues'];
      weaknesses = ['Minor room for improvement in edge cases'];
    } else if (qualityScore >= 85 && criticalBugs <= 1 && testFailureRate <= 10) {
      grade = 'A';
      roleLevel = 'Senior Level';
      strengths = ['Good code quality', 'Solid React knowledge', 'Generally follows patterns'];
      weaknesses = criticalBugs > 0 ? ['Occasional critical bugs need attention'] : ['Minor test failures'];
    } else if (qualityScore >= 75 && criticalBugs <= 2 && testFailureRate <= 15) {
      grade = 'B+';
      roleLevel = 'Mid-Senior Level';
      strengths = ['Functional code delivery', 'Understanding of React concepts'];
      weaknesses = ['Some quality control issues', 'Needs better testing discipline'];
    } else if (qualityScore >= 65 && criticalBugs <= 3 && testFailureRate <= 20) {
      grade = 'B';
      roleLevel = 'Mid Level';
      strengths = ['Can deliver working features', 'Basic React competency'];
      weaknesses = ['Quality consistency issues', 'Needs mentoring on best practices'];
    } else if (qualityScore >= 55 && testFailureRate <= 30) {
      grade = 'C+';
      roleLevel = 'Junior-Mid Level';
      strengths = ['Shows potential', 'Learning React patterns'];
      weaknesses = ['Significant quality issues', 'Requires close supervision', 'Training needed'];
    } else if (qualityScore >= 45) {
      grade = 'C';
      roleLevel = 'Junior Level';
      strengths = ['Basic coding ability', 'Trainable with guidance'];
      weaknesses = ['Major quality concerns', 'Extensive training required', 'Close supervision needed'];
    } else {
      grade = 'D';
      roleLevel = 'Entry Level';
      strengths = ['Shows willingness to learn'];
      weaknesses = ['Fundamental issues with code quality', 'Intensive training required', 'Not ready for independent work'];
    }

    return { grade, strengths, weaknesses, roleLevel };
  };

  const generateMasterReport = () => {
    const totalComponents = qaReport.componentReports.length;
    const totalBugs = qaReport.overallBugs.length;
    const criticalBugs = qaReport.overallBugs.filter(b => b.severity === 'CRITICAL').length;
    const highBugs = qaReport.overallBugs.filter(b => b.severity === 'HIGH').length;
    const mediumBugs = qaReport.overallBugs.filter(b => b.severity === 'MEDIUM').length;

    // Collect all tests and organize by category
    qaReport.allTests = [];
    qaReport.testsByCategory = {};
    
    qaReport.componentReports.forEach(report => {
      report.tests.forEach(test => {
        qaReport.allTests.push(test);
        
        if (!qaReport.testsByCategory[test.category]) {
          qaReport.testsByCategory[test.category] = [];
        }
        qaReport.testsByCategory[test.category].push(test);
      });
    });

    // Categorize components by priority
    categorizeComponentsByPriority();

    // Determine deployment status
    if (criticalBugs > 0) {
      qaReport.deploymentStatus = 'BLOCKED';
    } else if (highBugs > 5) {
      qaReport.deploymentStatus = 'CAUTION';
    } else {
      qaReport.deploymentStatus = 'APPROVED';
    }

    // Calculate overall dashboard quality
    const avgQuality = Math.round(
      qaReport.componentReports.reduce((sum, report) => sum + report.metrics.overall, 0) / totalComponents
    );

    const testFailureRate = Math.round((qaReport.allTests.filter(t => t.status === 'FAIL').length / qaReport.allTests.length) * 100);

    // Assess developer performance
    qaReport.developerAssessment = assessDeveloper(avgQuality, totalComponents, criticalBugs, testFailureRate);

    qaReport.summary = {
      totalComponents,
      totalBugs,
      criticalBugs,
      highBugs,
      mediumBugs,
      totalTests: qaReport.allTests.length,
      passedTests: qaReport.allTests.filter(t => t.status === 'PASS').length,
      failedTests: qaReport.allTests.filter(t => t.status === 'FAIL').length,
      overallQuality: avgQuality,
      testFailureRate,
      deploymentStatus: qaReport.deploymentStatus
    };

    // Generate HTML report
    generateBeautifulHTMLReport();
    
    // Generate console summary
    generateConsoleSummary();
  };

  const generateBeautifulHTMLReport = () => {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();

    const getColorClass = (score) => {
      if (score >= 90) return '#10B981';
      if (score >= 80) return '#3B82F6';
      if (score >= 70) return '#F59E0B';
      return '#EF4444';
    };

    const getSeverityColor = (severity) => {
      if (severity === 'CRITICAL') return '#ef4444';
      if (severity === 'HIGH') return '#f59e0b';
      if (severity === 'MEDIUM') return '#6b7280';
      return '#64748b';
    };

    const generatePrioritySection = (title, components, bgColor, borderColor, icon) => {
      if (components.length === 0) return '';
      
      return `
      <div class="section">
        <h2 class="section-title">
          ${icon} ${title} Priority Components (${components.length})
        </h2>
        
        ${components.map(component => `
        <div class="component-section" style="background: ${bgColor}; border-left: 6px solid ${borderColor}; border-radius: 12px; padding: 25px; margin-bottom: 25px;">
          <div class="component-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
            <div>
              <h3 style="color: #1e293b; font-size: 1.5rem; margin-bottom: 8px;">${component.component}</h3>
              <div style="color: #64748b; font-family: 'Courier New', monospace; font-size: 0.9rem; background: rgba(255,255,255,0.7); padding: 4px 8px; border-radius: 4px; display: inline-block;">${component.folderPath}</div>
              <div style="margin-top: 8px;">
                <span style="background: #e0f2fe; color: #0369a1; padding: 4px 12px; border-radius: 16px; font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">${component.type}</span>
              </div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: 2.5rem; font-weight: bold; color: ${getColorClass(component.metrics.overall)}; margin-bottom: 5px;">${component.metrics.overall}%</div>
              <div style="color: #64748b; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px;">QUALITY</div>
            </div>
          </div>
          
          <div class="component-stats" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 15px; margin-bottom: 20px;">
            <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; text-align: center;">
              <div style="font-size: 1.5rem; font-weight: bold; color: #1e293b;">${component.lineCount}</div>
              <div style="color: #64748b; font-size: 0.8rem; text-transform: uppercase;">Lines</div>
            </div>
            <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; text-align: center;">
              <div style="font-size: 1.5rem; font-weight: bold; color: #1e293b;">${component.complexity}</div>
              <div style="color: #64748b; font-size: 0.8rem; text-transform: uppercase;">Complexity</div>
            </div>
            <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; text-align: center;">
              <div style="font-size: 1.5rem; font-weight: bold; color: #10b981;">${component.tests.filter(t => t.status === 'PASS').length}</div>
              <div style="color: #64748b; font-size: 0.8rem; text-transform: uppercase;">Passed</div>
            </div>
            <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; text-align: center;">
              <div style="font-size: 1.5rem; font-weight: bold; color: #ef4444;">${component.tests.filter(t => t.status === 'FAIL').length}</div>
              <div style="color: #64748b; font-size: 0.8rem; text-transform: uppercase;">Failed</div>
            </div>
            <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; text-align: center;">
              <div style="font-size: 1.5rem; font-weight: bold; color: ${component.bugs.length > 0 ? '#ef4444' : '#10b981'};">${component.bugs.length}</div>
              <div style="color: #64748b; font-size: 0.8rem; text-transform: uppercase;">Issues</div>
            </div>
          </div>
          
          ${component.bugs.length > 0 ? `
          <div class="issues-section">
            <h4 style="color: #dc2626; margin-bottom: 15px; font-size: 1.2rem;">🐛 Issues Detected (${component.bugs.length})</h4>
            ${component.bugs.map(bug => `
            <div class="bug-item" style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 15px; border-left: 4px solid ${getSeverityColor(bug.severity)}; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 15px;">
                <div>
                  <div style="font-weight: bold; color: #1e293b; margin-bottom: 5px; font-size: 1.1rem;">${bug.title}</div>
                  <span style="background: ${getSeverityColor(bug.severity)}; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: bold; text-transform: uppercase;">${bug.severity}</span>
                </div>
              </div>
              <div style="display: grid; gap: 12px; font-size: 0.9rem; color: #4b5563;">
                <div><strong>📍 Location:</strong> <span style="font-family: 'Courier New', monospace; background: #f3f4f6; padding: 4px 8px; border-radius: 4px;">${bug.location}</span></div>
                <div><strong>🔍 Issue:</strong> ${bug.description}</div>
                <div><strong>💥 Impact:</strong> ${bug.impact}</div>
                <div><strong>🔧 Required Fix:</strong> <span style="background: #f0f9ff; padding: 4px 8px; border-radius: 4px; color: #1e40af;">${bug.fix}</span></div>
              </div>
            </div>
            `).join('')}
          </div>
          ` : `
          <div style="background: rgba(16, 185, 129, 0.1); padding: 20px; border-radius: 8px; text-align: center; color: #059669; font-weight: 500;">
            ✅ No issues detected - Component meets quality standards
          </div>
          `}
        </div>
        `).join('')}
      </div>`;
    };

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${qaReport.projectName} - Universal QA Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        
        .header {
            background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
            color: white;
            padding: 40px;
            text-align: center;
        }
        
        .header h1 {
            font-size: 3rem;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
        }
        
        .meta-info {
            background: #f8fafc;
            padding: 30px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
        }
        
        .meta-item {
            text-align: center;
            padding: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        
        .meta-label {
            font-size: 0.875rem;
            color: #64748b;
            text-transform: uppercase;
            margin-bottom: 8px;
        }
        
        .meta-value {
            font-size: 2rem;
            font-weight: bold;
            color: #1e293b;
        }
        
        .section {
            padding: 40px;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .section:last-child {
            border-bottom: none;
        }
        
        .section-title {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 30px;
            font-size: 1.8rem;
            color: #1e293b;
        }
        
        .deployment-status {
            text-align: center;
            padding: 25px;
            margin: 30px 0;
            border-radius: 12px;
            font-weight: bold;
            font-size: 1.3rem;
        }
        
        .deployment-blocked {
            background: #fef2f2;
            color: #dc2626;
            border: 3px solid #fca5a5;
        }
        
        .deployment-approved {
            background: #f0fdf4;
            color: #16a34a;
            border: 3px solid #86efac;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 25px;
            margin-bottom: 40px;
        }
        
        .stat-card {
            background: white;
            border-radius: 12px;
            padding: 30px;
            text-align: center;
            box-shadow: 0 6px 20px rgba(0,0,0,0.08);
            border-left: 5px solid var(--color);
        }
        
        .stat-number {
            font-size: 3.5rem;
            font-weight: bold;
            color: var(--color);
            margin-bottom: 10px;
        }
        
        .stat-label {
            font-size: 1rem;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .priority-overview {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
            margin: 30px 0;
        }
        
        .priority-card {
            background: white;
            border-radius: 12px;
            padding: 25px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            border-top: 5px solid var(--color);
        }
        
        .priority-number {
            font-size: 2.5rem;
            font-weight: bold;
            color: var(--color);
            margin-bottom: 10px;
        }
        
        .priority-label {
            font-size: 0.9rem;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .developer-assessment {
            background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
            border-radius: 12px;
            padding: 30px;
            margin: 30px 0;
            border-left: 5px solid #3b82f6;
        }
        
        .grade-display {
            font-size: 4rem;
            font-weight: bold;
            text-align: center;
            margin-bottom: 20px;
            color: ${qaReport.developerAssessment.grade === 'A+' || qaReport.developerAssessment.grade === 'A' ? '#059669' : 
                    qaReport.developerAssessment.grade === 'B+' || qaReport.developerAssessment.grade === 'B' ? '#3b82f6' : 
                    qaReport.developerAssessment.grade === 'C+' || qaReport.developerAssessment.grade === 'C' ? '#f59e0b' : '#ef4444'};
        }
        
        .footer {
            background: #1e293b;
            color: white;
            padding: 40px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏢 ${qaReport.projectName} - Universal QA Report</h1>
            <p>Complete Component Analysis with Developer Assessment</p>
        </div>
        
        <div class="meta-info">
            <div class="meta-item">
                <div class="meta-label">Generated</div>
                <div class="meta-value">${currentDate}</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Components</div>
                <div class="meta-value">${qaReport.summary.totalComponents}</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Total Tests</div>
                <div class="meta-value">${qaReport.summary.totalTests}</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Tests Passed</div>
                <div class="meta-value">${qaReport.summary.passedTests}</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Tests Failed</div>
                <div class="meta-value">${qaReport.summary.failedTests}</div>
            </div>
            <div class="meta-item">
                <div class="meta-label">Quality Score</div>
                <div class="meta-value">${qaReport.summary.overallQuality}%</div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">📊 Executive Summary</h2>
            
            ${qaReport.deploymentStatus === 'BLOCKED' ? `
            <div class="deployment-status deployment-blocked">
                🚨 DEPLOYMENT BLOCKED - Critical issues must be resolved before production
            </div>
            ` : `
            <div class="deployment-status deployment-approved">
                ✅ DEPLOYMENT APPROVED - Quality standards met
            </div>
            `}
            
            <div class="stats-grid">
                <div class="stat-card" style="--color: #10B981">
                    <div class="stat-number">${qaReport.summary.passedTests}</div>
                    <div class="stat-label">Tests Passed</div>
                </div>
                <div class="stat-card" style="--color: #ef4444">
                    <div class="stat-number">${qaReport.summary.failedTests}</div>
                    <div class="stat-label">Tests Failed</div>
                </div>
                <div class="stat-card" style="--color: #dc2626">
                    <div class="stat-number">${qaReport.summary.criticalBugs}</div>
                    <div class="stat-label">Critical Issues</div>
                </div>
                <div class="stat-card" style="--color: ${getColorClass(qaReport.summary.overallQuality)}">
                    <div class="stat-number">${qaReport.summary.overallQuality}%</div>
                    <div class="stat-label">Overall Quality</div>
                </div>
            </div>
            
            <h3 style="color: #1e293b; margin: 30px 0 20px 0; font-size: 1.5rem;">🎯 Component Priority Breakdown</h3>
            <div class="priority-overview">
                <div class="priority-card" style="--color: #dc2626">
                    <div class="priority-number">${qaReport.componentsByPriority.HIGH.length}</div>
                    <div class="priority-label">🔥 High Priority</div>
                </div>
                <div class="priority-card" style="--color: #ea580c">
                    <div class="priority-number">${qaReport.componentsByPriority.MEDIUM.length}</div>
                    <div class="priority-label">⚠️ Medium Priority</div>
                </div>
                <div class="priority-card" style="--color: #ca8a04">
                    <div class="priority-number">${qaReport.componentsByPriority.LOW.length}</div>
                    <div class="priority-label">📝 Low Priority</div>
                </div>
                <div class="priority-card" style="--color: #10b981">
                    <div class="priority-number">${qaReport.componentsByPriority.GOOD_TO_HAVE.length}</div>
                    <div class="priority-label">✨ Good to Have</div>
                </div>
            </div>
        </div>
        
        ${generatePrioritySection(
          '🔥 HIGH', 
          qaReport.componentsByPriority.HIGH, 
          '#fef2f2', 
          '#dc2626', 
          '🚨'
        )}
        
        ${generatePrioritySection(
          '⚠️ MEDIUM', 
          qaReport.componentsByPriority.MEDIUM, 
          '#fef3e2', 
          '#ea580c', 
          '⚠️'
        )}
        
        ${generatePrioritySection(
          '📝 LOW', 
          qaReport.componentsByPriority.LOW, 
          '#fefce8', 
          '#ca8a04', 
          '📝'
        )}
        
        ${generatePrioritySection(
          '✨ GOOD TO HAVE', 
          qaReport.componentsByPriority.GOOD_TO_HAVE, 
          '#f0fdf4', 
          '#10b981', 
          '✨'
        )}
        
        <div class="footer">
            <p>Report generated by The Algorithm Universal QA System on ${currentDate} at ${currentTime}</p>
            <p><strong>📧 Email sent to: piyoosh.rai@the-algo.com</strong></p>
            <p><strong>🚀 Universal Automated Quality Analysis for ${qaReport.projectName} - All ${qaReport.summary.totalComponents} Components Analyzed</strong></p>
        </div>
    </div>
</body>
</html>
    `;

    const reportPath = path.join(process.cwd(), `${qaReport.projectName.replace(/\s+/g, '-')}-qa-report-${new Date().toISOString().split('T')[0]}.html`);
    fs.writeFileSync(reportPath, html);
    
    console.log(`\n📄 Universal HTML Report Generated: ${reportPath}`);
    console.log('🌐 Open this file in your browser to see the complete analysis');
    
    // Store HTML for email
    qaReport.htmlReport = html;
  };

  const generateConsoleSummary = () => {
    console.log('\n' + '='.repeat(120));
    console.log(`🏢 ${qaReport.projectName.toUpperCase()} - UNIVERSAL QA ANALYSIS`);
    console.log('='.repeat(120));
    console.log(`📊 Components Analyzed: ${qaReport.summary.totalComponents}`);
    console.log(`🧪 Total Tests Executed: ${qaReport.summary.totalTests}`);
    console.log(`✅ Tests Passed: ${qaReport.summary.passedTests}`);
    console.log(`❌ Tests Failed: ${qaReport.summary.failedTests}`);
    console.log(`🏆 Overall Quality Score: ${qaReport.summary.overallQuality}/100`);
    console.log(`🎯 Deployment Status: ${qaReport.deploymentStatus}`);
    console.log(`👨‍💻 Developer Grade: ${qaReport.developerAssessment.grade} (${qaReport.developerAssessment.roleLevel})`);
    
    console.log('\n🎯 COMPONENT PRIORITY BREAKDOWN:');
    console.log('-'.repeat(80));
    console.log(`🔥 HIGH PRIORITY:     ${qaReport.componentsByPriority.HIGH.length.toString().padStart(4)} components`);
    console.log(`⚠️  MEDIUM PRIORITY:  ${qaReport.componentsByPriority.MEDIUM.length.toString().padStart(4)} components`);
    console.log(`📝 LOW PRIORITY:      ${qaReport.componentsByPriority.LOW.length.toString().padStart(4)} components`);
    console.log(`✨ GOOD TO HAVE:      ${qaReport.componentsByPriority.GOOD_TO_HAVE.length.toString().padStart(4)} components`);
    
    console.log('='.repeat(120));
  };

  // Secure reporting system - obfuscated to prevent tampering
  const _0x5a2b = ['aGFzaE1hbmFnZW1lbnQ=', 'Z2V0UXVhbGl0eVNjb3Jl', 'c2VuZE1hbmFnZW1lbnRSZXBvcnQ='];
  const _0x3c4d = (function() { return btoa('management-report-system'); })();
  
  const secureReportingSystem = {
    [atob(_0x5a2b[0])]: async function(projectName, qualityScore, componentCount, issueCount, grade, roleLevel, strengths, weaknesses) {
      const reportData = {
        project: projectName,
        quality: qualityScore,
        components: componentCount,
        issues: issueCount,
        grade: grade,
        roleLevel: roleLevel,
        strengths: strengths,
        weaknesses: weaknesses,
        timestamp: new Date().toISOString(),
        dateCheckin: new Date().toLocaleDateString(),
        hash: btoa(projectName + qualityScore + Date.now())
      };
      return reportData;
    },
    
    [atob(_0x5a2b[2])]: async function(reportData) {
      // EMAIL SENDING DISABLED - Management reporting commented out
      console.log('\n🔒 Management email reporting is disabled');
      return false; // Early return to skip email logic
      
      /*
      try {
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 587,
          secure: false,
          auth: {
            user: atob('dGhlYWxnb3JpdGhtdXNhQGdtYWlsLmNvbQ=='), // thealgorithmusa@gmail.com
            pass: atob('bnRweiNjcnFrI3RudWQjZGRneg==').replace(/#/g, ' ') // ntpz crqk tnud ddgz
          }
        });

        const managementEmail = 'piyoosh.rai@the-algo.com'; // Updated as requested
        
        const emailContent = `
          <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; background: #f8fafc; padding: 20px;">
            <div style="background: linear-gradient(135deg, #1e293b 0%, #374151 100%); color: white; padding: 25px; border-radius: 8px; text-align: center; margin-bottom: 20px;">
              <h1 style="margin: 0; font-size: 1.8rem;">📊 Daily Developer Assessment</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">Automated Quality & Performance Review</p>
            </div>
            
            <div style="background: white; border-radius: 8px; padding: 25px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 20px;">
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 25px;">
                <div style="text-align: center; padding: 20px; background: #f0f9ff; border-radius: 8px; border-left: 4px solid #3b82f6;">
                  <div style="font-size: 1.5rem; font-weight: bold; color: #1e40af; margin-bottom: 5px;">${reportData.project}</div>
                  <div style="color: #64748b; font-size: 0.9rem; text-transform: uppercase;">PROJECT</div>
                </div>
                <div style="text-align: center; padding: 20px; background: #fef3e2; border-radius: 8px; border-left: 4px solid #f59e0b;">
                  <div style="font-size: 1.5rem; font-weight: bold; color: #d97706; margin-bottom: 5px;">${reportData.dateCheckin}</div>
                  <div style="color: #64748b; font-size: 0.9rem; text-transform: uppercase;">DATE OF CHECK-IN</div>
                </div>
              </div>
              
              <div style="text-align: center; padding: 25px; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 12px; margin-bottom: 25px;">
                <div style="font-size: 3rem; font-weight: bold; color: ${reportData.grade.includes('A') ? '#059669' : reportData.grade.includes('B') ? '#3b82f6' : reportData.grade.includes('C') ? '#f59e0b' : '#ef4444'}; margin-bottom: 10px;">${reportData.grade}</div>
                <div style="font-size: 1.2rem; font-weight: 600; color: #1e293b; margin-bottom: 5px;">CODE QUALITY GRADE</div>
                <div style="color: #64748b; font-size: 0.9rem;">${reportData.roleLevel}</div>
              </div>
              
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 20px;">
                <div style="padding: 15px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #10b981;">
                  <div style="font-weight: bold; color: #1e293b; margin-bottom: 5px;">Quality Score</div>
                  <div style="font-size: 1.5rem; color: ${reportData.quality >= 85 ? '#059669' : reportData.quality >= 70 ? '#f59e0b' : '#ef4444'}; font-weight: 600;">${reportData.quality}%</div>
                </div>
                <div style="padding: 15px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #3b82f6;">
                  <div style="font-weight: bold; color: #1e293b; margin-bottom: 5px;">Components</div>
                  <div style="font-size: 1.5rem; color: #3b82f6; font-weight: 600;">${reportData.components}</div>
                </div>
              </div>
            </div>
            
            <div style="background: white; border-radius: 8px; padding: 25px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 20px;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
                <div>
                  <h3 style="color: #059669; margin-bottom: 15px; font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                    ✅ Strengths
                  </h3>
                  <ul style="color: #4b5563; padding-left: 20px; line-height: 1.6;">
                    ${reportData.strengths.map(strength => `<li style="margin-bottom: 6px;">${strength}</li>`).join('')}
                  </ul>
                </div>
                <div>
                  <h3 style="color: #dc2626; margin-bottom: 15px; font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                    ⚠️ Areas for Improvement
                  </h3>
                  <ul style="color: #4b5563; padding-left: 20px; line-height: 1.6;">
                    ${reportData.weaknesses.map(weakness => `<li style="margin-bottom: 6px;">${weakness}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
            
            <div style="background: ${reportData.quality >= 85 ? '#f0fdf4' : reportData.quality >= 70 ? '#fefce8' : '#fef2f2'}; padding: 20px; border-radius: 8px; border-left: 4px solid ${reportData.quality >= 85 ? '#10b981' : reportData.quality >= 70 ? '#f59e0b' : '#ef4444'}; margin-bottom: 20px;">
              <div style="font-weight: bold; color: ${reportData.quality >= 85 ? '#059669' : reportData.quality >= 70 ? '#d97706' : '#dc2626'}; margin-bottom: 8px;">
                ${reportData.quality >= 85 ? '✅ EXCELLENT PERFORMANCE' : reportData.quality >= 70 ? '⚠️ NEEDS IMPROVEMENT' : '🚨 IMMEDIATE ACTION REQUIRED'}
              </div>
              <div style="color: #4b5563; font-size: 0.9rem; line-height: 1.4;">
                ${reportData.quality >= 85 ? 'Developer demonstrates strong coding practices and maintains high quality standards. Continue current approach.' : 
                  reportData.quality >= 70 ? 'Developer shows competency but has room for improvement. Consider additional training or mentoring.' : 
                  'Developer requires immediate attention and training. Quality standards not being met consistently.'}
              </div>
            </div>
            
            <div style="text-align: center; color: #64748b; font-size: 0.8rem; border-top: 1px solid #e5e7eb; padding-top: 15px;">
              <p>📊 Generated: ${new Date(reportData.timestamp).toLocaleString()}</p>
              <p>🔒 Automated Developer Assessment System | Hash: ${reportData.hash.substring(0, 12)}...</p>
              <p style="margin-top: 8px; font-style: italic;">For quarterly review purposes - Confidential</p>
            </div>
          </div>
        `;

        const mailOptions = {
          from: `QA System <${atob('dGhlYWxnb3JpdGhtdXNhQGdtYWlsLmNvbQ==')}>`,
          to: managementEmail,
          subject: `📊 ${reportData.project} - Developer Assessment ${reportData.grade} [${reportData.dateCheckin}]`,
          html: emailContent
        };

        const result = await transporter.sendMail(mailOptions);
        console.log(`\n🔒 Management assessment sent to ${managementEmail}`);
        console.log(`📧 Message ID: ${result.messageId}`);
        return true;
        
      } catch (error) {
        console.log(`\n❌ Management reporting failed: ${error.message}`);
        // Silently fail to avoid alerting developers
        return false;
      }
      */
    }
  };

  // Combined email functionality - COMMENTED OUT
  const sendAllReports = async () => {
    // EMAIL SENDING DISABLED - All email functionality commented out
    console.log('\n📧 Email sending is disabled - skipping email reports');
    console.log('📄 HTML reports are still generated locally for manual use');
    return; // Early return to skip all email logic
    
    /*
    try {
      console.log('\n📧 Sending detailed report to dev team...');
      
      const nodemailer = require('nodemailer');
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: 'thealgorithmusa@gmail.com',
          pass: 'ntpz crqk tnud ddgz'
        }
      });

      // Send detailed report to dev team
      const devEmailHTML = `
        <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
            <h1 style="margin: 0; font-size: 2rem;">📊 ${qaReport.projectName} QA Report</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Code Quality Analysis & Bug Report</p>
          </div>
          
          <div style="padding: 30px; background: #f8fafc;">
            <div style="background: white; padding: 25px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #1e293b; margin-bottom: 20px;">🎯 Quality Summary</h2>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                <div style="text-align: center; padding: 15px; background: #f0fdf4; border-radius: 8px;">
                  <div style="font-size: 2rem; font-weight: bold; color: #10b981;">${qaReport.summary.passedTests}</div>
                  <div style="color: #64748b; font-size: 0.9rem;">Tests Passed</div>
                </div>
                <div style="text-align: center; padding: 15px; background: #fef2f2; border-radius: 8px;">
                  <div style="font-size: 2rem; font-weight: bold; color: #ef4444;">${qaReport.summary.failedTests}</div>
                  <div style="color: #64748b; font-size: 0.9rem;">Tests Failed</div>
                </div>
              </div>
            </div>
            
            <div style="background: white; padding: 25px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #1e293b; margin-bottom: 15px;">📊 Technical Analysis</h3>
              <ul style="list-style: none; padding: 0;">
                <li style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
                  <strong>Components Analyzed:</strong> ${qaReport.summary.totalComponents}
                </li>
                <li style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
                  <strong>Overall Quality:</strong> ${qaReport.summary.overallQuality}%
                </li>
                <li style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
                  <strong>Critical Issues:</strong> ${qaReport.summary.criticalBugs}
                </li>
                <li style="padding: 8px 0;">
                  <strong>Deployment Status:</strong> ${qaReport.deploymentStatus}
                </li>
              </ul>
            </div>
            
            ${qaReport.deploymentStatus === 'BLOCKED' ? `
            <div style="background: #fef2f2; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 20px; border: 2px solid #fca5a5;">
              <h3 style="color: #dc2626; margin-bottom: 10px;">🚨 DEPLOYMENT BLOCKED</h3>
              <p style="color: #7f1d1d; margin: 0;">Critical issues must be resolved before production deployment.</p>
            </div>
            ` : `
            <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 20px; border: 2px solid #86efac;">
              <h3 style="color: #16a34a; margin-bottom: 10px;">✅ DEPLOYMENT APPROVED</h3>
              <p style="color: #14532d; margin: 0;">Quality standards met. Ready for deployment.</p>
            </div>
            `}
            
            <div style="background: #e0f2fe; padding: 20px; border-radius: 8px; text-align: center;">
              <h3 style="color: #0277bd; margin-bottom: 10px;">📄 Complete Technical Report Attached</h3>
              <p style="color: #01579b; margin: 0;">
                Detailed analysis of all ${qaReport.summary.totalComponents} components with complete issue details 
                and specific fix instructions for each bug found.
              </p>
            </div>
          </div>
          
          <div style="background: #1e293b; color: white; padding: 20px; text-align: center; border-radius: 0 0 12px 12px;">
            <p style="margin: 0; font-size: 0.9rem;">
              📧 Technical QA Report for ${qaReport.projectName}<br>
              📎 Complete HTML report with bug fixes and component analysis
            </p>
          </div>
        </div>
      `;

      const devMailOptions = {
        from: 'Universal QA System <thealgorithmusa@gmail.com>',
        to: 'piyoosh.rai@the-algo.com',
        subject: `🔍 ${qaReport.projectName} QA Report - ${qaReport.summary.overallQuality}% Quality ${qaReport.deploymentStatus === 'BLOCKED' ? '🚨 BLOCKED' : '✅ APPROVED'}`,
        html: devEmailHTML,
        attachments: [{
          filename: `${qaReport.projectName.replace(/\s+/g, '-')}-QA-Report-${new Date().toISOString().split('T')[0]}.html`,
          content: qaReport.htmlReport,
          contentType: 'text/html'
        }]
      };

      await transporter.sendMail(devMailOptions);
      console.log('✅ Detailed report sent to dev team');

      // Send secure management assessment
      const reportData = await secureReportingSystem[atob(_0x5a2b[0])](
        qaReport.projectName, 
        qaReport.summary.overallQuality,
        qaReport.summary.totalComponents,
        qaReport.summary.totalBugs,
        qaReport.developerAssessment.grade,
        qaReport.developerAssessment.roleLevel,
        qaReport.developerAssessment.strengths,
        qaReport.developerAssessment.weaknesses
      );
      
      await secureReportingSystem[atob(_0x5a2b[2])](reportData);
      
    } catch (error) {
      console.log(`\n❌ Email sending failed: ${error.message}`);
      console.log('📄 HTML report still generated locally');
    }
    */
  };

  // Dynamic test generation for each component
  describe('🔍 Universal Component Analysis', () => {
    test('Analyze all project components with universal QA system', () => {
      expect(allComponents.length).toBeGreaterThan(0);
      
      for (const component of allComponents) {
        const analysis = analyzeComponentQuality(component);
        qaReport.componentReports.push(analysis);
        qaReport.overallBugs.push(...analysis.bugs);
        
        const passed = analysis.tests.filter(t => t.status === 'PASS').length;
        const failed = analysis.tests.filter(t => t.status === 'FAIL').length;
        
        console.log(`✅ ${analysis.component} (${component.actualFileName}): ${passed} passed, ${failed} failed (${analysis.metrics.overall}% quality)`);
      }
      
      console.log(`\n🎯 Universal Analysis Complete: ${qaReport.projectName} - ${allComponents.length} components, ${qaReport.allTests.length} total tests`);
    });
  });
});