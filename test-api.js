// 测试API调用功能
console.log('开始测试API调用...');

// 引入API相关函数（在浏览器环境中，这些函数已经挂载到window对象上）
if (typeof window === 'undefined') {
    // 在Node.js环境中，需要模拟window对象
    global.window = {};
    // 读取并执行api.js文件
    const fs = require('fs');
    const apiContent = fs.readFileSync('./api.js', 'utf8');
    eval(apiContent);
}

// 准备测试数据
const testData = {
    userType: 'parent',
    grade: 'grade7',
    textbookVersion: '人教版',
    subject: '数学',
    examInfo: {
        type: '期中考试',
        date: '2024-04-15',
        scoreRange: '80-90',
        totalScore: '120'
    },
    mistakes: [
        {
            subject: '数学',
            questionType: '选择题',
            knowledgePoint: '一元一次方程',
            errorReason: '计算错误',
            difficulty: '中等',
            remark: '解方程时符号出错'
        },
        {
            subject: '数学',
            questionType: '填空题',
            knowledgePoint: '几何图形',
            errorReason: '概念不清',
            difficulty: '困难',
            remark: '对平行线性质理解有误'
        },
        {
            subject: '数学',
            questionType: '解答题',
            knowledgePoint: '应用题',
            errorReason: '审题偏差',
            difficulty: '中等',
            remark: '误解了题目中的数量关系'
        }
    ]
};

// 测试API调用
async function testAPICall() {
    try {
        console.log('测试数据准备完毕，开始调用API...');
        
        // 调用API
        const result = await window.callAnalyzeAPI(
            testData.userType,
            testData.grade,
            testData.mistakes,
            testData.examInfo,
            testData.textbookVersion,
            testData.subject
        );
        
        console.log('API调用成功，结果如下：');
        console.log('成功状态:', result.success);
        console.log('报告版本:', result.data.reportVersion);
        console.log('年级:', result.data.grade);
        console.log('教材版本:', result.data.textbookVersion);
        console.log('主要科目:', result.data.subject);
        console.log('错题总数:', result.data.totalMistakes);
        
        // 检查是否返回了专业分析和大白话解读
        if (result.data.professionalAnalysis) {
            console.log('✓ 包含专业分析报告');
        }
        
        if (result.data.plainLanguageAnalysis) {
            console.log('✓ 包含大白话解读');
        }
        
        console.log('\n测试完成！');
        
        // 如果API返回了真实数据，输出部分专业分析内容
        if (result.data.professionalAnalysis) {
            console.log('\n专业分析报告（部分）：');
            console.log(result.data.professionalAnalysis.substring(0, 500) + '...');
        }
        
        // 如果API返回了真实数据，输出部分大白话解读内容
        if (result.data.plainLanguageAnalysis) {
            console.log('\n大白话解读（部分）：');
            console.log(result.data.plainLanguageAnalysis.substring(0, 500) + '...');
        }
        
    } catch (error) {
        console.error('API测试失败:', error);
    }
}

// 运行测试
testAPICall();