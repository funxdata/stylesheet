export const container = `
<div class="doc-shell" id="container"></div>
`

export const aside =`
<aside class="doc-aside">
  <!-- 分组菜单 -->
  <div class="doc-aside-groups">
    <% it.navdata.forEach(function(rowitem){ %>
    <% if(rowitem.haschild){ %>
      <p class="doc-aside-group-title">
        <%=rowitem.name%>
      </p>
      <ul class="doc-aside-list">
        <% rowitem.item.forEach(function(itemchild){ %>
        <li>
          <a href="<%=itemchild.rout%>" class="doc-aside-link">
            <%=itemchild.title%>
          </a>
        </li>
        <% }) %>
      </ul>
    <% }else{ %>
      <ul class="doc-aside-list doc-aside-list-sm" style="height:20px;line-height:20px;">
        <li>
          <a href="<%=rowitem.rout%>" class="doc-aside-link doc-aside-link-inline">
            <%=rowitem.title%>
          </a>
        </li>
      </ul>
    <% }}) %>
  </div>
</aside>

`
