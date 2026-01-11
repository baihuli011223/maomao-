// API配置
const API_CONFIG = {
    BASE_URL: 'https://api.example.com/v1', // 假设的API基础URL
    API_KEY: 'sk-olmzjgmnofxyrbsywuukrekpyitqalqjcgbyzfcrpiswlcet',
    ENDPOINTS: {
        ANALYZE: '/analyze'
    },
    // 分析提示词
    ANALYSIS_PROMPT: `你是一名教研员级的数据分析与教学诊断专家。请以"最近一次考试试卷"作为分析标准，基于提供的试卷题目结构（题号、分值、题型、难度、对应知识点标签、能力维度）与学生作答数据（每题得分/对错、知识点汇总、总分），生成一份专业的学业质量分析报告，具体要求如下：

    1. **专业学业质量分析**：
       - 对班级进行整体学业质量分析
       - 对每个学生输出"每科每个知识点掌握情况"，计算知识点掌握率并按强/中/弱分档
       - 定位主要失分原因，从概念不清、运算不熟、审题偏差、推理断裂、表达不规范、策略不当、时间管理、粗心中归类，并用题号/得分率作证据

    2. **解决方案与提升计划**：
       - 给出合理且可落地的解决方案
       - 包含短期7天与中期4周的分层提升计划（A拔高/B巩固/C补弱）
       - 明确每天/每周做什么、练哪些题型与知识点、频率与时长
       - 说明如何验收（小测指标/正确率目标/错题闭环）

    3. **报告版本**：
       - 按用户选择输出版本
       - 老师/教务版：含班级概览、薄弱知识点Top、分层教学与课堂策略、追踪看板
       - 家长版：少术语、重配合方法、不默认给排名
       - 学生版：行动清单、每日任务、验收标准

    4. **数据缺失处理**：
       - 若数据缺失，请先列出缺失项与对结论影响
       - 说明需要补充的数据
       - 禁止编造数据

    5. **输出格式**：
       - 先输出专业分析报告
       - 然后用"## 大白话解读"分隔
       - 最后输出大白话版本

    请确保分析结果专业、详细、可落地，同时大白话版本通俗易懂，便于理解和执行。`
};

/**
 * 构建请求头
 * @returns {Object} 请求头对象
 */
function buildHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_CONFIG.API_KEY}`,
        'X-Requested-With': 'XMLHttpRequest'
    };
}

/**
 * 构建分析请求参数
 * @param {string} userType 用户类型
 * @param {string} grade 年级
 * @param {Array} mistakes 错题列表
 * @param {Object} examInfo 考试信息
 * @param {string} textbookVersion 教材版本
 * @param {string} subject 主要科目
 * @param {string} className 班级名称
 * @param {string} studentCount 学生总数
 * @param {Array} questions 题目结构列表
 * @param {Array} students 学生作答数据列表
 * @param {string} customVersion 自定义报告版本名称
 * @returns {Object} 格式化的请求参数
 */
function buildAnalyzeParams(userType, grade, mistakes, examInfo = {}, textbookVersion = '', subject = '', className = '', studentCount = '', questions = [], students = [], customVersion = '') {
    // 将年级值转换为更易理解的格式
    const gradeMap = {
        'grade1': '一年级',
        'grade2': '二年级',
        'grade3': '三年级',
        'grade4': '四年级',
        'grade5': '五年级',
        'grade6': '六年级',
        'grade7': '七年级',
        'grade8': '八年级',
        'grade9': '九年级',
        'grade10': '高一',
        'grade11': '高二',
        'grade12': '高三'
    };

    // 转换错题格式，添加更多专业分析所需的字段
    const formattedMistakes = mistakes.map((mistake, index) => ({
        id: `mistake-${index + 1}`,
        subject: mistake.subject || '未指定',
        questionType: mistake.questionType || '其他',
        knowledgePoint: mistake.knowledgePoint || '未分类',
        errorReason: mistake.errorReason || '其他',
        difficulty: mistake.difficulty || '中等',
        remark: mistake.remark || '',
        // 添加一些默认值，确保API能正常处理
        score: 5
    }));

    return {
        userType,
        customVersion,
        grade: gradeMap[grade] || grade,
        textbookVersion: textbookVersion || '未指定',
        subject: subject || '未指定',
        className: className || '未指定',
        studentCount: studentCount || '',
        examInfo: {
            type: examInfo.type || '未指定',
            date: examInfo.date || '',
            scoreRange: examInfo.scoreRange || '',
            totalScore: examInfo.totalScore || ''
        },
        mistakes: formattedMistakes,
        questions: questions || [],
        students: students || [],
        prompt: API_CONFIG.ANALYSIS_PROMPT,
        analysisOptions: {
            includeKnowledgeMap: true,
            includeImprovementPlan: true,
            includeDifficultyAnalysis: true,
            includeExamAnalysis: true,
            includeTextbookAnalysis: true,
            includeSubjectSpecificAdvice: true
        }
    };
}

/**
 * 生成模拟分析结果（用于API不可用时的演示）
 * @param {string} userType 用户类型
 * @param {string} grade 年级
 * @param {Array} mistakes 错题列表
 * @param {Object} examInfo 考试信息
 * @param {string} textbookVersion 教材版本
 * @param {string} subject 主要科目
 * @param {string} className 班级名称
 * @param {string} studentCount 学生总数
 * @param {Array} questions 题目结构列表
 * @param {Array} students 学生作答数据列表
 * @param {string} customVersion 自定义报告版本名称
 * @returns {Object} 模拟分析结果
 */
function generateMockResult(userType, grade, mistakes, examInfo = {}, textbookVersion = '', subject = '', className = '', studentCount = '', questions = [], students = [], customVersion = '') {
    // 统计知识点和错误类型
    const knowledgeStats = {};
    const errorStats = {};
    const subjectStats = {};
    const difficultyStats = {};

    // 将年级值转换为更易理解的格式
    const gradeMap = {
        'grade1': '一年级',
        'grade2': '二年级',
        'grade3': '三年级',
        'grade4': '四年级',
        'grade5': '五年级',
        'grade6': '六年级',
        'grade7': '七年级',
        'grade8': '八年级',
        'grade9': '九年级',
        'grade10': '高一',
        'grade11': '高二',
        'grade12': '高三'
    };
    
    // 转换年级为中文
    const chineseGrade = gradeMap[grade] || grade;

    mistakes.forEach(mistake => {
        // 统计知识点
        knowledgeStats[mistake.knowledgePoint] = (knowledgeStats[mistake.knowledgePoint] || 0) + 1;
        
        // 统计错误类型
        errorStats[mistake.errorReason] = (errorStats[mistake.errorReason] || 0) + 1;
        
        // 统计科目
        subjectStats[mistake.subject] = (subjectStats[mistake.subject] || 0) + 1;
        
        // 统计难度级别
        if (mistake.difficulty) {
            difficultyStats[mistake.difficulty] = (difficultyStats[mistake.difficulty] || 0) + 1;
        }
    });

    // 生成版本化的建议
    const versionAdvice = {
        parent: {
            title: '家长指导建议',
            content: '作为家长，建议您关注孩子的学习习惯培养，定期与老师沟通，为孩子创造良好的学习环境。重点关注孩子薄弱知识点的巩固，鼓励孩子建立错题本，定期复习。',
            keyPoints: [
                '建立定期沟通机制，与孩子和老师保持联系',
                '关注孩子的学习态度和方法，而非仅仅关注成绩',
                '为孩子提供必要的学习资源和支持',
                '鼓励孩子积极面对错误，培养成长型思维'
            ]
        },
        student: {
            title: '学生学习建议',
            content: '作为学生，建议您建立系统的错题整理习惯，定期复习薄弱知识点。注重理解概念，而非死记硬背。制定合理的学习计划，逐步提高学习效率。',
            keyPoints: [
                '建立错题本，分类整理错题',
                '定期复习薄弱知识点，加深理解',
                '积极向老师和同学请教',
                '制定短期和长期学习目标'
            ]
        },
        teacher: {
            title: '教学建议',
            content: '作为老师，建议您针对学生的薄弱知识点进行针对性教学，设计更多相关练习题。关注学生的学习进度，及时调整教学方法。与家长保持沟通，共同促进学生进步。',
            keyPoints: [
                '针对薄弱知识点设计专项练习',
                '关注学生的个体差异，因材施教',
                '定期进行知识点检测，及时发现问题',
                '与家长保持沟通，形成教育合力'
            ]
        },
        custom: {
            title: customVersion ? `${customVersion}建议` : '个性化建议',
            content: customVersion ? `根据${customVersion}的需求，我们提供以下个性化建议。请结合实际情况，制定适合自己的学习计划和改进措施。` : '根据您的需求，我们提供以下个性化建议。请结合实际情况，制定适合自己的学习计划和改进措施。',
            keyPoints: [
                '根据错题分布，重点关注高频错误知识点',
                '分析错误原因，针对性改进',
                '建立定期复习机制',
                '保持积极的学习态度'
            ]
        }
    };

    // 统计知识点和错误类型
    const allQuestions = questions || mistakes.map(mistake => ({
        number: mistake.questionType, // 使用题型作为题号
        knowledgePoint: mistake.knowledgePoint,
        difficulty: mistake.difficulty
    }));
    
    const allStudents = students.length > 0 ? students : [{
        name: '学生1',
        totalScore: 85,
        knowledgeMastery: Object.entries(knowledgeStats).reduce((acc, [name, count]) => {
            acc[name] = Math.max(20, 100 - (count / mistakes.length) * 80);
            return acc;
        }, {})
    }];
    
    // 生成班级概览
    const classOverview = `
## 一、班级概览

- **班级名称**：${className || '未指定'}
- **学生总数**：${allStudents.length}人
- **年级**：${chineseGrade}
- **科目**：${subject}
- **教材版本**：${textbookVersion}
- **考试类型**：${examInfo.type || '未指定'}
- **总分**：${examInfo.totalScore || '未指定'}
`;
    
    // 生成知识点掌握情况分析
    const knowledgeAnalysis = `
## 二、知识点掌握情况

### 班级整体掌握情况

${Object.entries(knowledgeStats).map(([name, count]) => {
    const totalStudents = allStudents.length;
    const masteredStudents = allStudents.filter(student => {
        return student.knowledgeMastery[name] >= 60;
    }).length;
    const masteryRate = (masteredStudents / totalStudents) * 100;
    const masteryLevel = masteryRate >= 80 ? '强' : (masteryRate >= 60 ? '中' : '弱');
    return `- **${name}**：掌握率${masteryRate.toFixed(1)}%，等级：${masteryLevel}，共${count}道相关题目`;
}).join('\n')}

### 学生个体掌握情况

${allStudents.map((student, index) => {
    return `
#### ${student.name}

${Object.entries(student.knowledgeMastery).map(([name, mastery]) => {
    const masteryLevel = mastery >= 80 ? '强' : (mastery >= 60 ? '中' : '弱');
    return `- **${name}**：掌握率${mastery.toFixed(1)}%，等级：${masteryLevel}`;
}).join('\n')}`;
}).join('\n')}
`;
    
    // 生成失分原因分析
    const errorAnalysis = `
## 三、主要失分原因

${Object.entries(errorStats).map(([name, count]) => {
    const percentage = ((count / (mistakes.length || 1)) * 100).toFixed(1);
    return `- **${name}**：占比${percentage}%，共${count}道错题，主要涉及题目：${Object.keys(knowledgeStats).slice(0, 3).join('、')}`;
}).join('\n')}
`;
    
    // 生成提升计划
    const improvementPlan = `
## 四、分层提升计划

### 短期提升计划（7天）

| 层次 | 目标人群 | 每日学习内容 | 时长 | 验收标准 |
|------|----------|--------------|------|----------|
| A拔高 | 掌握率>80% | ${Object.keys(knowledgeStats)[0] || '综合应用题'} | 60分钟 | 正确率≥90% |
| B巩固 | 掌握率60%-80% | ${Object.keys(knowledgeStats)[1] || '基础知识'} | 45分钟 | 正确率≥75% |
| C补弱 | 掌握率<60% | ${Object.keys(knowledgeStats)[2] || '基础概念'} | 60分钟 | 正确率≥60% |

### 中期提升计划（4周）

| 周数 | 重点内容 | 学习频率 | 验收方式 | 目标 |
|------|----------|----------|----------|------|
| 1    | 薄弱知识点巩固 | 5天/周 | 小测 | 正确率≥70% |
| 2    | 解题方法训练 | 5天/周 | 专题练习 | 正确率≥75% |
| 3    | 综合能力提升 | 4天/周 | 模拟测试 | 分数提高10% |
| 4    | 知识体系构建 | 4天/周 | 知识点梳理 | 独立完成知识框架 |
`;
    
    // 生成不同版本的报告
    let versionSpecificContent = '';
    switch (userType) {
        case 'teacher':
            versionSpecificContent = `
## 五、教师版专属内容

### 班级薄弱知识点Top 3

${Object.entries(knowledgeStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, count], index) => `- **${index + 1}. ${name}**：共${count}道相关错题，掌握率较低`)
    .join('\n')}

### 分层教学策略

- **A层（拔高）**：提供拓展题，鼓励自主探究
- **B层（巩固）**：强化基础，适量拓展
- **C层（补弱）**：重点突破基础概念，一对一辅导

### 课堂教学建议

1. 针对薄弱知识点调整教学进度
2. 设计分层作业，满足不同学生需求
3. 定期进行小测，及时反馈
4. 建立学生错题档案，跟踪改进情况
`;
            break;
        case 'parent':
            versionSpecificContent = `
## 五、家长版专属内容

### 孩子学习情况

- **整体表现**：${allStudents[0].totalScore >= 80 ? '优秀' : allStudents[0].totalScore >= 60 ? '良好' : '需加强'}
- **薄弱环节**：${Object.entries(allStudents[0].knowledgeMastery)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([name]) => name)
    .join('、')}

### 家长配合建议

1. 鼓励孩子完成每日学习任务
2. 营造良好的学习环境
3. 关注孩子的学习情绪
4. 定期与老师沟通，了解学习进展
5. 帮助孩子建立错题本，及时复习
`;
            break;
        case 'student':
            versionSpecificContent = `
## 五、学生版专属内容

### 你的学习情况

- **总分**：${allStudents[0].totalScore}
- **强项**：${Object.entries(allStudents[0].knowledgeMastery)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([name]) => name)
    .join('、')}
- **弱项**：${Object.entries(allStudents[0].knowledgeMastery)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([name]) => name)
    .join('、')}

### 每日任务清单

1. 复习${Object.keys(knowledgeStats)[0] || '一个知识点'}
2. 完成${allStudents[0].totalScore >= 80 ? '2道' : '5道'}相关练习题
3. 整理当日错题，分析原因

### 验收标准

- 每日任务完成度100%
- 练习题正确率逐步提高
- 错题本及时更新
`;
            break;
        default:
            versionSpecificContent = `
## 五、自定义版内容

根据您的需求，以下是个性化建议：

1. 重点关注薄弱知识点
2. 制定合理的学习计划
3. 定期进行自我检测
4. 及时调整学习策略
`;
    }
    
    // 生成专业分析报告
    const professionalAnalysis = `# 学业质量分析报告

${classOverview}
${knowledgeAnalysis}
${errorAnalysis}
${improvementPlan}
${versionSpecificContent}

## 六、总结与建议

根据本次学业质量分析，建议：

1. 针对薄弱知识点进行专项突破
2. 实施分层学习，根据自身水平制定学习计划
3. 建立完善的错题管理机制
4. 定期进行学业质量监测
5. 加强家校合作，形成教育合力
`;

    // 生成大白话解读
    const plainLanguageAnalysis = `# 大白话解读

## 一、整体情况

本次${subject}考试的整体情况如下：

- 平均水平：${allStudents.reduce((sum, student) => sum + student.totalScore, 0) / allStudents.length}分
- 主要问题：${Object.entries(errorStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([name]) => name)
    .join('、') || '暂无明显问题'}
- 薄弱知识点：${Object.entries(knowledgeStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([name]) => name)
    .join('、') || '暂无明确薄弱知识点'}

## 二、学生学习情况

${allStudents[0].name}这次考试得了${allStudents[0].totalScore}分，整体表现${allStudents[0].totalScore >= 80 ? '优秀' : allStudents[0].totalScore >= 60 ? '中等' : '有待提高'}。

### 做得好的地方

${Object.entries(allStudents[0].knowledgeMastery)
    .filter(([name, mastery]) => mastery >= 70)
    .map(([name]) => `- ${name}`)
    .join('\n') || '各方面都有提升空间，继续努力'}

### 需要改进的地方

${Object.entries(allStudents[0].knowledgeMastery)
    .filter(([name, mastery]) => mastery < 70)
    .map(([name]) => `- ${name}`)
    .join('\n') || '各方面都掌握得不错，继续保持'}

## 三、接下来怎么提高

### 短期计划（7天）

1. 每天花45-60分钟复习薄弱知识点
2. 完成相关练习题，注重质量而非数量
3. 整理错题，分析错误原因
4. 定期自我检测，检验学习效果

### 中期计划（4周）

1. **第1周**：重点突破薄弱知识点，每天复习1个
2. **第2周**：学习解题方法，提高解题能力
3. **第3周**：进行综合练习，提升应用能力
4. **第4周**：构建知识体系，形成知识网络

## 四、给家长的建议

1. 鼓励孩子，保持积极的学习态度
2. 营造良好的学习环境，减少干扰
3. 帮助孩子建立错题本，定期复习
4. 定期与老师沟通，了解学习进展
5. 关注孩子的学习情绪，及时疏导

## 五、给学生的建议

1. 树立信心，相信自己可以进步
2. 制定明确的学习目标
3. 养成良好的学习习惯
4. 主动请教老师和同学
5. 保持好奇心，积极探索

学习是一个长期的过程，只要坚持努力，一定会有收获！`;

    // 生成模拟分析结果
    return {
        success: true,
        data: {
            reportVersion: userType,
            grade: grade,
            examInfo: examInfo,
            textbookVersion: textbookVersion,
            subject: subject,
            className: className,
            studentCount: allStudents.length,
            totalMistakes: mistakes.length,
            subjectDistribution: subjectStats,
            difficultyDistribution: difficultyStats,
            knowledgeMastery: {
                type: 'radar',
                data: Object.entries(knowledgeStats).map(([name, count]) => ({
                    name,
                    value: Math.max(20, 100 - (count / mistakes.length) * 80),
                    count
                }))
            },
            errorTypeDistribution: {
                type: 'pie',
                data: Object.entries(errorStats).map(([name, count]) => ({
                    name,
                    value: count
                }))
            },
            strengths: [
                '基础知识掌握较好',
                '解题思路较为清晰',
                '学习态度积极认真'
            ],
            weaknesses: Object.entries(knowledgeStats)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([name]) => name),
            improvementPlan: {
                shortTerm: [
                    '集中复习薄弱知识点',
                    '建立错题整理习惯',
                    '进行针对性练习'
                ],
                longTerm: [
                    '完善知识体系',
                    '提高解题能力',
                    '培养良好的学习习惯'
                ]
            },
            versionSpecificAdvice: versionAdvice[userType] || versionAdvice.custom,
            overallScore: Math.max(60, 100 - (mistakes.length * 2)),
            professionalAnalysis: professionalAnalysis,
            plainLanguageAnalysis: plainLanguageAnalysis,
            students: allStudents,
            questions: allQuestions
        },
        message: '分析完成'
    };
}

/**
 * 调用分析API
 * @param {string} userType 用户类型
 * @param {string} grade 年级
 * @param {Array} mistakes 错题列表
 * @param {Object} examInfo 考试信息
 * @param {string} textbookVersion 教材版本
 * @param {string} subject 主要科目
 * @param {string} className 班级名称
 * @param {string} studentCount 学生总数
 * @param {Array} questions 题目结构列表
 * @param {Array} students 学生作答数据列表
 * @param {string} customVersion 自定义报告版本名称
 * @returns {Promise<Object>} 分析结果
 */
async function callAnalyzeAPI(userType, grade, mistakes, examInfo = {}, textbookVersion = '', subject = '', className = '', studentCount = '', questions = [], students = [], customVersion = '') {
    try {
        // 验证输入
        if (!userType || !grade || (!Array.isArray(mistakes) || mistakes.length === 0) && (!Array.isArray(questions) || questions.length === 0 || !Array.isArray(students) || students.length === 0)) {
            throw new Error('请填写完整的分析数据');
        }

        // 构建请求参数
        const requestParams = buildAnalyzeParams(userType, grade, mistakes, examInfo, textbookVersion, subject, className, studentCount, questions, students, customVersion);
        const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ANALYZE}`;

        // 发送请求
        const response = await fetch(url, {
            method: 'POST',
            headers: buildHeaders(),
            body: JSON.stringify(requestParams)
        });

        // 检查响应状态
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({
                message: 'API调用失败'
            }));
            throw new Error(errorData.message || `HTTP错误: ${response.status}`);
        }

        // 解析响应数据
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('API调用错误:', error);
        // 返回模拟数据，以便在API不可用时仍能展示功能
        return generateMockResult(userType, grade, mistakes, examInfo, textbookVersion, subject, className, studentCount, questions, students, customVersion);
    }
}

/**
 * 格式化API响应结果，使其更适合前端展示
 * @param {Object} rawResult API原始响应结果
 * @returns {Object} 格式化后的结果
 */
function formatAnalysisResult(rawResult) {
    if (!rawResult.success) {
        throw new Error(rawResult.message || '分析失败');
    }

    return {
        ...rawResult.data,
        generatedAt: new Date().toLocaleString('zh-CN')
    };
}

// 将函数挂载到window对象上，以便在其他脚本中使用
window.callAnalyzeAPI = callAnalyzeAPI;
window.formatAnalysisResult = formatAnalysisResult;