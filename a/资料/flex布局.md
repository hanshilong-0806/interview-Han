# 十二、flex布局

Flex布局是什么？  lex是Flexible Box的缩写，意为弹性布局，用来为盒模型提供最大的灵活性

采用Flex布局的元素，称为Flex容器(flex container)，简称容器。他是所有子元素自动称为容器成员，称为Flex项目(flex item)简称项目

容器默认存在两根轴: 水平的主轴(main axis)和垂直的交叉轴(cross axis)。主轴的开始位置(与边框的交叉点)叫做main start，结束的位置佳作main end；价差周的开始位置又叫做cross start，结束为止叫做cross end。
项目默认沿主轴排列。单个项目占据的主轴控件佳作main size，占据的交叉轴控件叫做cross size

三、容器的属性

	 flex-direction属性 决定主轴的方向，即项目的排列方向
			row:默认值，主轴为水平方向，起点在左端
			row-reverse:主轴为水平方向，起点在有段
			column:主轴为垂直方向，起点在上方
			column-reverse:主轴为垂直方向，起点在下方
	 flex-wrap属性 决定一条轴线排不下该如何换行
			nowrap:默认值，不换行
			wrap：换行，第一行在上方 
			wrap-reverse：换行，第一行在下方 
	flex-flow属性 是flex-direction属性和flex-wrap属性的简写形式 
	justify-content属性 定义了项目在主轴上的对齐方式
			flex-start：默认值左对齐
			flex-end：右对齐
			center：居中
			space-between：两端对齐，项目之间的间隔都相等
			space-around：每个项目两侧的间隔相等。所以，项目之间的间隔比项目与				边框的间隔大一倍
	 align-items属性 定义项目在交叉轴上如何对齐 
			flex-start：交叉轴的起点对齐
			flex-end：价差周的终点对齐
			center：交叉轴的中点对齐
			baseline：项目的第一行文字的基线对齐
			stretch：默认值，如果项目未设置豪赌或者auto，将占满整个容器的高度
	align-content属性 定义了多跟轴线的对齐方式，如果项目只有一根轴线，该属性不起作用
			flex-start：与交叉轴的起点对齐
			flex-end：与交叉轴的终点对齐
			center：与交叉轴的中点对齐
			space-between：与检查周两端对齐，轴线之间的间隔平均分布
			space-around，没跟轴线两侧的间隔都相等。所以，轴线之间的间隔与轴线				与边框的的间隔大一倍
			strech：默认值轴线占满整个交叉轴
四、项目的属性 
	order属性 定义了项目的排列顺序，数值越小，排列于考前，默认为0   order:<number>;

	 flex-grow属性 定义了项目的放大比例，默认为0，如果存在剩余控件，也不放大
	flex-shrink属性 定义了项目的缩小比列，默认为1，如果空间不足，该项目将缩小 0不缩小
	lex-basis属性 定义了在分配多余空间之前，项目占据的主轴空间（main size）。浏览器根据这个属		性，计算主轴是否有多余空间，它的默认值为auto，即项目的本来大小
	flex属性 是flex-grow属性flex-shrink属性和flex-basis属性的简写，默认值为 0 1 auto ，后两个属		性可选
	 align-self属性 允许单个项目有与其他项目不一样的对齐方式，可覆盖align-items属性，默认值为			auto，表示继承父元素的align-items属性，如果没有父元素，则等同于stretch
			auto 继承父级align-items 属性
			flex-start 起点对齐
			flex-end 终点对齐
			center  中点对齐
			baseline 项目第一行文字基线对齐
			stretch 如果项目未设置高度或设为auto 将沾满整个容器高度