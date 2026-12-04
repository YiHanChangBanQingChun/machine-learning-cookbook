# 线性模型：线性回归、Logistic 回归与 Softmax 回归

> 线性模型是理解“损失如何定义、梯度如何求出、参数如何更新”的最短路径。教材第 11 章与对应 PPT 都强调：线性函数虽然表达有限，但在特征维数高、样本量大时速度优势明显，也是许多复杂模型的基本构件。

## 1. 基本形式

给定特征向量 $\mathbf x=(x_1,\dots,x_d)^{\mathsf T}$，线性模型为
$$
f(\mathbf x)=\mathbf w^{\mathsf T}\mathbf x+b
=\sum_{j=1}^d w_j x_j+b.
$$

- 回归任务：直接把 $f(\mathbf x)$ 当作预测值。
- 分类任务：把 $f(\mathbf x)$ 当作分数（logit），再经 sigmoid 或 softmax 转成概率。
- 若把偏置吸收进向量，令 $\tilde{\mathbf x}=(1,\mathbf x)^{\mathsf T}$、$\tilde{\mathbf w}=(b,\mathbf w)^{\mathsf T}$，可写成 $\tilde{\mathbf w}^{\mathsf T}\tilde{\mathbf x}$。

“线性”指的是**对参数线性**，不一定对原始输入线性。例如 $f(x)=w_1x+w_2x^2$ 对 $w_1,w_2$ 仍是线性模型，但能拟合曲线。遥感里把光谱指数、纹理、形状特征作为输入时，这个技巧非常常见。

本章的三种模型其实共用同一个线性打分 $\mathbf w^{\mathsf T}\mathbf x+b$，差别只在后面接什么：回归直接把它当预测值，二分类过 sigmoid，多分类过 softmax。下面这张图把三者并排画在一起。

![图 07-1 线性模型家族：回归 → Logistic → Softmax](images/fig07-01-linear-models.png)

> **图 07-1**　左：线性回归——蓝线是最小二乘直线，红虚线是每个样本的残差，目标是最小化残差平方和。中：Logistic——sigmoid 把任意实数 $z$ 压到 $(0,1)$，红点标出 $z=0$、概率恰为 $0.5$ 的位置，对应决策边界 $\mathbf w^{\mathsf T}\mathbf x+b=0$。右：Softmax——三个分数 $z=+2.1,+0.8,-0.5$ 被压成 $0.742/0.202/0.055$，三者相加为 1。**读图要点**：三联图共用同一个“线性打分”，区别只在输出端接什么函数；Logistic 正是 $K=2$ 的 Softmax 特例（图中写作 $\sigma(z)=e^z/(e^z+e^0)$）。**容易看错的地方**：左图的红虚线是“点到直线的竖直残差”，既不是数据点也不是另一条拟合线；中图里 $z=0$ 的竖虚线才是决策边界，不要把曲线的渐近线当成阈值；右图 bar 的长度是**概率**而非分数，$z=-0.5$ 的分数为负，概率却仍是正的 0.055。

## 2. 线性回归

### 2.1 最小二乘目标

给定 $n$ 个样本，设计矩阵 $\mathbf X\in\mathbb R^{n\times d}$，标签 $\mathbf y\in\mathbb R^n$，平方损失为
$$
J(\mathbf w)=\|\mathbf X\mathbf w-\mathbf y\|_2^2
=\sum_{i=1}^n(\mathbf w^{\mathsf T}\mathbf x_i-y_i)^2.
$$

求梯度并令其为零：
$$
\nabla_{\mathbf w}J=2\mathbf X^{\mathsf T}(\mathbf X\mathbf w-\mathbf y)=0
\quad\Longrightarrow\quad
\mathbf X^{\mathsf T}\mathbf X\mathbf w=\mathbf X^{\mathsf T}\mathbf y.
$$

这组方程称为**正规方程**。若 $\mathbf X^{\mathsf T}\mathbf X$ 可逆：
$$
\mathbf w^*=(\mathbf X^{\mathsf T}\mathbf X)^{-1}\mathbf X^{\mathsf T}\mathbf y.
$$

### 2.2 几何意义

$\mathbf X\mathbf w$ 是 $\mathbf X$ 的列向量张成的子空间中的向量。最小二乘就是在这个子空间里找离 $\mathbf y$ 最近的点；残差 $\mathbf y-\mathbf X\mathbf w$ 与该子空间正交，所以有 $\mathbf X^{\mathsf T}(\mathbf y-\mathbf X\mathbf w)=0$。

### 2.3 什么时候不能直接用解析解

- $\mathbf X^{\mathsf T}\mathbf X$ 奇异：特征共线或 $d>n$，例如遥感影像波段高度相关。
- $d$ 很大时求逆代价高。
- 需要在线更新时更适合梯度下降。

加入 L2 正则（岭回归）：
$$
J(\mathbf w)=\|\mathbf X\mathbf w-\mathbf y\|^2+\lambda\|\mathbf w\|^2,
$$
解析解变为
$$
\mathbf w^*=(\mathbf X^{\mathsf T}\mathbf X+\lambda\mathbf I)^{-1}\mathbf X^{\mathsf T}\mathbf y.
$$
加上 $\lambda\mathbf I$ 后通常可逆，且参数幅度受约束。

## 3. Logistic 回归

### 3.1 从分数到概率

二分类中，标签 $y\in\{0,1\}$。直接用线性函数预测概率会超出 $[0,1]$，因此用 sigmoid 函数：
$$
\sigma(z)=\frac1{1+e^{-z}},\qquad z=\mathbf w^{\mathsf T}\mathbf x+b.
$$

性质：

- $\sigma(z)\in(0,1)$，严格单调递增；
- $\sigma(0)=0.5$；
- $\sigma(-z)=1-\sigma(z)$；
- $\sigma'(z)=\sigma(z)\bigl(1-\sigma(z)\bigr)$。

令 $\hat y=\sigma(z)$ 表示 $P(Y=1\mid\mathbf x)$。决策规则为 $\hat y\ge 0.5$ 判为 1，否则判为 0；等价于 $z\ge0$。

### 3.2 交叉熵损失

对单个样本：
$$
L=-y\log\hat y-(1-y)\log(1-\hat y).
$$

真值 $y=1$ 时 $L=-\log\hat y$，真值 $y=0$ 时 $L=-\log(1-\hat y)$。正确类别的概率越接近 0，损失越大并趋于无穷，从而强烈惩罚“自信地答错”。

为什么不用平方误差？平方误差配 sigmoid 后对 $z$ 的梯度含因子 $\sigma'(z)$，当输出接近 0 或 1 时梯度很小，训练慢；交叉熵配 sigmoid 时梯度为 $\hat y-y$，没有这个饱和因子。这不是审美选择，而是由最大似然导出的自然损失，见 [03](03-数学基础二-概率统计与最优化.md)。

### 3.3 梯度推导

设 $z=\mathbf w^{\mathsf T}\mathbf x+b$，$\hat y=\sigma(z)$。利用链式法则：
$$
\frac{\partial L}{\partial z}
=
-\frac{y}{\hat y}\hat y(1-\hat y)
-\frac{1-y}{1-\hat y}\bigl(-\hat y(1-\hat y)\bigr)
=\hat y-y.
$$

于是
$$
\frac{\partial L}{\partial\mathbf w}=(\hat y-y)\mathbf x,\qquad
\frac{\partial L}{\partial b}=\hat y-y.
$$

对 $B$ 个样本取平均即得 batch 梯度。整个推导只用到了 sigmoid 的导数与链式法则。

### 3.4 凸性

Logistic 回归的交叉熵损失关于 $\mathbf w$ 是凸函数；加 L2 正则后严格凸。因此梯度下降在适当步长下可以收敛到全局最优。这里说的是**线性 logit + 交叉熵**这个组合；把 sigmoid 堆成多层网络后，损失不再凸，见 [10](10-神经网络-前向传播与反向传播.md)。

### 3.5 优点与局限

优点：

- 不需假设类条件特征服从高斯分布，避免分布假设错误的代价；
- 输出概率，便于阈值调整与风险评估；
- 函数光滑可导，优化算法成熟；
- 高维特征下速度快。

局限：

- 只能表示线性决策边界（除非手工构造非线性特征）；
- 特征高度相关时系数不稳定，需要正则化；
- 概率校准依赖模型假设，不能无条件当作真实概率使用。

## 4. Softmax 回归

### 4.1 多分类模型

对 $K$ 类，为每个类别设一个线性分数：
$$
v_k=\mathbf w_k^{\mathsf T}\mathbf x+b_k,\qquad k=1,\dots,K.
$$

用 Softmax 转成概率：
$$
p_k=\frac{e^{v_k}}{\sum_{j=1}^K e^{v_j}},\qquad \sum_{k=1}^K p_k=1.
$$

真实标签用独热向量 $\mathbf q$ 表示，则
$$
L=-\sum_{k=1}^K q_k\log p_k=-\log p_y.
$$

Logistic 回归是 $K=2$ 的特例：两类分数只差一个常数自由度，可用单个 sigmoid 表示。

### 4.2 参数个数

若输入维数为 $d$、类别数为 $K$，每类一套 $(\mathbf w_k,b_k)$，共 $K(d+1)$ 个参数。由于 Softmax 对全体分数同时加常数不变，参数其实存在冗余；实际实现通常固定其中一套为零或直接优化 $K$ 套并依赖正则打破冗余。

### 4.3 梯度推导

先求 $\partial p_k/\partial v_i$：

- 当 $k=i$：$\partial p_i/\partial v_i=p_i(1-p_i)$；
- 当 $k\ne i$：$\partial p_k/\partial v_i=-p_ip_k$。

于是
$$
\frac{\partial L}{\partial v_i}
=
-\sum_k q_k\frac{\partial\log p_k}{\partial v_i}
=
-\sum_k \frac{q_k}{p_k}\frac{\partial p_k}{\partial v_i}
=p_i-q_i.
$$

写得很展开一些：
$$
-\frac{q_i}{p_i}p_i(1-p_i)-\sum_{k\ne i}\frac{q_k}{p_k}(-p_ip_k)
=-q_i+q_i\sum_k p_k+p_i\sum_{k\ne i}q_k
=p_i-q_i.
$$

因此
$$
\frac{\partial L}{\partial\mathbf w_i}=(p_i-q_i)\mathbf x,\qquad
\frac{\partial L}{\partial b_i}=p_i-q_i.
$$

这与 [10](10-神经网络-前向传播与反向传播.md) 中神经网络输出层的公式完全相同：输出层本质上就是 Softmax 回归。

### 4.4 数值稳定

若某个 $v_k=10000$，$e^{v_k}$ 会溢出。实现时令 $c=\max_j v_j$，用
$$
p_k=\frac{e^{v_k-c}}{\sum_j e^{v_j-c}}.
$$

更稳妥的做法是直接计算 log-softmax：
$$
\log p_k=v_k-c-\log\sum_j e^{v_j-c}.
$$

PyTorch 的 `torch.nn.CrossEntropyLoss` 接收 logits 并内部完成这一步；不要先把 logits 经 Softmax 变成概率再传入，否则会重复 Softmax 并损失数值精度。

## 5. 一个小例子

单个样本 $\mathbf x=(2,1)^{\mathsf T}$，两类分数为 $v_1=1.0$、$v_2=3.0$。

$$
e^{v_1}=2.718,\quad e^{v_2}=20.086,\quad
p_1=\frac{2.718}{22.804}\approx0.119,\quad
p_2\approx0.881.
$$

若真实类别为 1（$q=(1,0)$），则
$$
L=-\log 0.119\approx2.13.
$$
梯度为
$$
\frac{\partial L}{\partial v_1}=0.119-1=-0.881,\qquad
\frac{\partial L}{\partial v_2}=0.881-0=0.881.
$$

梯度说明：应**增大** $v_1$、**减小** $v_2$，与直觉一致。注意梯度符号与“参数更新”中的减号配合：更新时 $\mathbf w\leftarrow\mathbf w-\eta\nabla J$。

## 6. 与课程作业的联系

- 小作业的贝叶斯/决策树用传统特征；线性模型可作为同一数据的基线。
- MNIST 全连接网络的输出层是 Softmax 十分类，推导见 [10](10-神经网络-前向传播与反向传播.md)。
- 任务 4 方式 2 的 CNN 在 128 维特征后接 1,623 类线性分类头，训练目标就是这里的多类交叉熵；其 top-1 与交叉熵可能反向变化，见 [18](18-实验设计与统计推断.md)。
- Softmax 回归与 Logistic 回归都是广义线性模型；这一点在 PPT 的提问中被明确点出。

## 7. 常见误区

1. **用 sigmoid 代替 Softmax 做多分类**。若各类互斥，sigmoid 输出不保证和为 1；Softmax 才是合适选择。PPT 中问“能否用 sigmoid 代替？”答案是否定的，除非把问题改造成多个独立的二分类。
2. **把 logit 当成概率**。logit 可为任意实数，必须经 Softmax/sigmoid 转换。
3. **认为交叉熵是凸的就等于神经网络也是凸的**。只有线性模型部分成立。
4. **先 Softmax 再调用 PyTorch CrossEntropyLoss**。框架期望 logits。
5. **忽略特征尺度**。线性回归/Logistic 回归对特征尺度敏感，遥感中不同波段的量纲差异大，应标准化，见 [19](19-遥感与小作业综合实践.md)。

## 8. 小结

线性回归用平方误差得到可解析求解的正规方程；Logistic 回归用 sigmoid 与交叉熵把线性分数变成二分类概率；Softmax 回归把它们推广到多分类，梯度统一为 $p-q$。这组模型既是教材第 11 章的核心，也是理解神经网络输出层的钥匙。下一章转向另一种思路：[降维与线性判别分析](08-降维与线性判别分析.md)。
